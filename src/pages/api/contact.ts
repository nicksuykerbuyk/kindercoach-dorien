/**
 * Verwerkt de inschrijvingsformulieren (zie src/forms.ts).
 * 1. verzendlimiet per IP-adres (Cloudflare Rate Limiting)
 * 2. honeypot + verplichte velden controleren
 * 3. Turnstile-token controleren bij Cloudflare
 * 4. mail versturen via SMTP of Brevo (zie src/lib/mail.ts)
 *
 * De gegevens worden nergens opgeslagen: ze gaan alleen door naar de mailbox.
 *
 * Geheimen (in Cloudflare als Secret, nooit in de code):
 *   TURNSTILE_SECRET_KEY + SMTP_PASSWORD of BREVO_API_KEY
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { site } from '../../site.config';
import { forms } from '../../forms';
import { sendMail, MailConfigError, type MailSecrets } from '../../lib/mail';

export const prerender = false;

type Env = MailSecrets & {
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ');

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  const fail = (error: string, status = 400) =>
    wantsJson ? Response.json({ error }, { status }) : redirect('/bedankt?status=fout', 303);
  const ok = () => (wantsJson ? Response.json({ ok: true }) : redirect('/bedankt', 303));

  const vars = env as unknown as Env;
  const ip = request.headers.get('cf-connecting-ip') ?? '';

  // Verzendlimiet: zie "ratelimits" in wrangler.jsonc
  if (vars.CONTACT_LIMITER && ip) {
    const { success } = await vars.CONTACT_LIMITER.limit({ key: ip });
    if (!success) return fail('Je hebt net al een inschrijving verstuurd. Probeer het binnen een minuut opnieuw.', 429);
  }

  // Alleen formulieren vanaf de eigen site aanvaarden
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return fail('Ongeldige aanvraag.', 403);

  const data = await request.formData();
  const get = (key: string) => String(data.get(key) ?? '').trim();

  // Bot vulde de honeypot in: doe alsof het gelukt is
  if (get('website')) return ok();

  const def = forms[get('form')];
  if (!def) return fail('Onbekend formulier.');

  const values: [string, string][] = [];
  for (const f of def.fields) {
    const max = f.type === 'textarea' ? 5000 : 300;
    let v = get(f.name).slice(0, max);
    if (f.type !== 'textarea') v = oneLine(v);
    if (f.type === 'radio' && v && !f.options?.includes(v)) v = '';
    if (f.required && !v) return fail(`Vul het veld “${f.label}” in.`);
    if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return fail('Vul een geldig e-mailadres in.');
    values.push([f.label, v]);
  }
  if (get('privacy') !== 'ja') return fail('Gelieve akkoord te gaan met de privacyverklaring.');

  // Turnstile
  if (!vars.TURNSTILE_SECRET_KEY) return fail('Het formulier is nog niet volledig ingesteld.', 500);
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: vars.TURNSTILE_SECRET_KEY,
      response: get('cf-turnstile-response'),
      remoteip: ip,
    }),
  })
    .then((r) => r.json() as Promise<{ success: boolean }>)
    .catch(() => ({ success: false }));
  if (!verify.success) return fail('De spamcontrole is mislukt.');

  const childName = oneLine(get(def.nameField)).slice(0, 120);
  const email = get(def.emailField).slice(0, 200);
  const page = get('page').slice(0, 200);
  const rows = [...values, ['Pagina', page]] as [string, string][];

  const html = `
    <h2>${escape(def.subject)}</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .map(([k, v]) => `<tr><td valign="top"><strong>${escape(k)}</strong></td><td>${escape(v || '–').replace(/\n/g, '<br>')}</td></tr>`)
        .join('')}
    </table>`;
  const text = `${def.subject}\n\n${rows.map(([k, v]) => `${k}: ${v || '–'}`).join('\n')}`;

  try {
    await sendMail(
      {
        subject: `${def.subject} – ${childName}`,
        html,
        text,
        replyTo: { email, name: `Ouder van ${childName}` },
      },
      vars,
    );
  } catch (err) {
    console.error('Mailfout', site.form.provider, err);
    if (err instanceof MailConfigError) return fail('Het formulier is nog niet volledig ingesteld.', 500);
    return fail('Je inschrijving kon niet verzonden worden.', 502);
  }

  return ok();
};

export const ALL: APIRoute = () => new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
