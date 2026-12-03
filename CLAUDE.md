# Instructies voor Claude

Dit is de Astro-starter van Billie Branding (of een klantsite die ervan afgeleid is). Lees eerst `README.md`.

## Uitgangspunten

- **Geen sjabloonsite.** Homepage en pagina's worden per klant op maat ontworpen. Kopieer geen pagina-opbouw van een andere klant tenzij Nick dat vraagt.
- **Huisstijl alleen via `src/styles/tokens.css`.** Gebruik in componenten altijd de CSS-variabelen (`var(--color-primary)`, `var(--space-m)`, …), nooit losse kleurcodes of pixelmaten.
- **Klantgegevens alleen via `src/site.config.ts`.** Geen telefoonnummers, adressen of e-mailadressen hardcoderen in pagina's.
- **Niets verzinnen** in klantteksten: alleen info die Nick gaf of die in de bronnen staat.
- Componenten zijn `.astro` met scoped `<style>`. Geen extra frameworks (React, Tailwind, …) tenzij Nick erom vraagt.
- Lettertypes alleen via de Fonts API in `astro.config.mjs` (Astro host ze zelf). Nooit een `<link>` naar Google Fonts of een ander extern CDN (GDPR).
- Foto's in `src/assets/` en tonen met `<Image>`/`<Picture>` uit `astro:assets`, altijd met een zinvolle `alt`. Originelen vooraf verkleinen tot max. ± 2400 px.
- Iets extern ingesloten (Maps, YouTube, …)? Domein toevoegen aan de CSP in `public/_headers` én aan `privacy.extraProcessors`.
- Bij een overzet van een bestaande site: alle oude URL's doorverwijzen in `public/_redirects`.
- Herhalende inhoud via de collecties in `src/content.config.ts`; eenmalige pagina's vrij in `src/pages/`.

## Techniek

- Astro (static) + `@astrojs/cloudflare`. Alle pagina's worden vooraf gebouwd; alleen `src/pages/api/contact.ts` draait als Worker (`prerender = false`).
- Mail via `src/lib/mail.ts`: `smtp` (mailbox van de klant, worker-mailer) of `brevo`, gekozen in `site.form.provider`.
- Secrets (`TURNSTILE_SECRET_KEY`, `SMTP_PASSWORD` of `BREVO_API_KEY`) staan als Secret in Cloudflare, nooit in de repo.
- Publiceren gebeurt via de Cloudflare Worker die aan de repo gekoppeld is: elke push naar `main` gaat live, andere branches krijgen een previewlink.
- Controleer na wijzigingen altijd met `npm run check` en `npm run build`.
