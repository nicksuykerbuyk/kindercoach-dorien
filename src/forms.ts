/**
 * Inschrijvingsformulieren, overgenomen van de oude site (Contact Form 7 / Themify).
 * Dezelfde definitie wordt gebruikt om het formulier te tonen (InschrijvingForm.astro)
 * én om de inzending te controleren en de mail op te bouwen (src/pages/api/contact.ts).
 */

export type Field = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'date' | 'textarea' | 'radio';
  required?: boolean;
  options?: string[];
  autocomplete?: string;
};

export type FormDef = {
  id: string;
  /** Onderwerp van de mail */
  subject: string;
  /** Veld dat in het onderwerp komt (naam van het kind) */
  nameField: string;
  /** E-mailveld: wordt het antwoordadres */
  emailField: string;
  fields: Field[];
};

/** Gemeenschappelijke velden. `ouders` = of de gegevens van mama en papa verplicht zijn. */
const kind = (ouders: boolean): Field[] => [
  { name: 'naam_kind', label: 'Naam van het kind', type: 'text', required: true },
  { name: 'adres', label: 'Adres', type: 'text', required: true, autocomplete: 'street-address' },
  { name: 'geboortedatum', label: 'Geboortedatum', type: 'date', required: true },
  { name: 'gegevens_mama', label: 'Gegevens mama', type: 'text', required: ouders },
  { name: 'gegevens_papa', label: 'Gegevens papa', type: 'text', required: ouders },
  { name: 'email', label: 'E-mailadres', type: 'email', required: true, autocomplete: 'email' },
  { name: 'telefoon', label: 'Telefoonnummer', type: 'tel', required: true, autocomplete: 'tel' },
  { name: 'reden', label: 'Reden van inschrijving', type: 'text', required: true },
];

const extra: Field = { name: 'extra', label: 'Extra informatie (optioneel)', type: 'textarea' };

export const forms: Record<string, FormDef> = {
  lesjes: {
    id: 'lesjes',
    subject: 'Nieuwe inschrijving ontspanningslesjes',
    nameField: 'naam_kind',
    emailField: 'email',
    // Zelfde velden en verplichte velden als het Contact Form 7-formulier op de oude site
    fields: [
      ...kind(true),
      {
        name: 'groep',
        label: 'Plaats',
        type: 'radio',
        required: true,
        options: ['Kleuters', '1e, 2e en 3e leerjaar', '4e, 5e en 6e leerjaar'],
      },
      { name: 'school', label: 'School', type: 'text', required: true },
      { name: 'allergieen', label: 'Allergieën', type: 'text', required: true },
      { name: 'uitpasnummer', label: 'Uitpasnummer (kansentarief)', type: 'text', required: true },
      { name: 'rekeningnummer', label: 'Rekeningnummer voor kortingen of terugbetalingen', type: 'text', required: true },
      extra,
    ],
  },
  kampen: {
    id: 'kampen',
    subject: 'Inschrijving kampje',
    nameField: 'naam_kind',
    emailField: 'email',
    // Zelfde velden als het Themify-formulier op de oude kampenpagina
    fields: [
      ...kind(false),
      { name: 'allergieen', label: 'Allergieën', type: 'text' },
      { name: 'rekeningnummer', label: 'Rekeningnummer voor kortingen of terugbetalingen', type: 'text' },
      extra,
    ],
  },
};
