/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://kindercoachdorien.be',
  /** workers.dev-adres; de automatische klikronde test hier zolang live false is */
  previewUrl: 'https://kindercoach-dorien.nick-c6f.workers.dev',
  /**
   * false zolang het domein nog naar de oude WordPress-site wijst:
   * dan krijgt elke pagina noindex en wordt de preview niet geïndexeerd.
   * Op true zetten bij de livegang.
   */
  live: true,
  name: 'Kindercoach Dorien',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description:
    'Creatieve kindercoaching aan huis in Essen: ontspanningslesjes volgens de Alohi-methodiek, kleinschalige kampjes in de vakanties en rouwbegeleiding.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@kindercoachdorien.be',
    phone: '0468 28 86 87',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Stationsstraat 135',
      postalCode: '2910',
      city: 'Essen',
      country: 'BE',
    },
    vat: 'BE 1001.660.503',
    /** Rekeningnummer (stond op de oude site als "BTW BE 87 7340 4291 1694") */
    iban: 'BE87 7340 4291 1694',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Ontspanningslesjes', href: '/ontspanningslesjes/' },
    { label: 'Kampen', href: '/kampen/' },
  ],

  /**
   * Knop rechts in de header (optioneel, zet op null om te verbergen).
   * Op pagina's met een inschrijvingsformulier springt hij naar dat formulier.
   * Op de andere pagina's (home, privacy) opent hij een keuzelijstje met de formulieren.
   */
  headerCta: {
    label: 'Kind inschrijven',
    /** Link in de footer: de inschrijfknoppen op de homepage */
    href: '/#inschrijven',
    choices: [
      { label: 'Ontspanningslesjes', href: '/ontspanningslesjes/#inschrijven' },
      { label: 'Kampen', href: '/kampen/#inschrijven' },
    ],
  } as { label: string; href: string; choices: { label: string; href: string }[] } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Inschrijvingsformulieren (de velden zelf staan in src/forms.ts) */
  form: {
    /** Waar de inschrijvingen naartoe gaan */
    to: 'info@kindercoachdorien.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'info@kindercoachdorien.be', name: 'Website Kindercoach Dorien' },
    smtp: {
      /** MXroute-server van dit domein (MX-record) */
      host: 'everest.mxrouting.net',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'info@kindercoachdorien.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek): widget "Kindercoach Dorien" in Cloudflare
     * (domeinen kindercoachdorien.be + workers.dev-preview).
     */
    turnstileSiteKey: '0x4AAAAAAGkU-Io4gD3dz0P3',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-03',
    /** Hoe lang inschrijvingen bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om de lesjes of het kamp te organiseren en af te ronden',
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
