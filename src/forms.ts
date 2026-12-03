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
  /** Twee velden naast elkaar op grotere schermen */
  half?: boolean;
  hint?: string;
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

const kind: Field[] = [
  { name: 'naam_kind', label: 'Naam van het kind', type: 'text', required: true, half: true },
  { name: 'geboortedatum', label: 'Geboortedatum', type: 'date', required: true, half: true },
  { name: 'adres', label: 'Adres', type: 'text', required: true, autocomplete: 'street-address' },
  { name: 'gegevens_mama', label: 'Gegevens mama', type: 'text', half: true },
  { name: 'gegevens_papa', label: 'Gegevens papa', type: 'text', half: true },
  { name: 'email', label: 'E-mailadres', type: 'email', required: true, autocomplete: 'email', half: true },
  { name: 'telefoon', label: 'Telefoonnummer', type: 'tel', required: true, autocomplete: 'tel', half: true },
  { name: 'reden', label: 'Reden van inschrijving', type: 'text', required: true },
];

const slot: Field[] = [
  { name: 'allergieen', label: 'Allergieën', type: 'text' },
  { name: 'rekeningnummer', label: 'Rekeningnummer voor kortingen of terugbetalingen', type: 'text' },
  { name: 'extra', label: 'Extra informatie (optioneel)', type: 'textarea' },
];

export const forms: Record<string, FormDef> = {
  lesjes: {
    id: 'lesjes',
    subject: 'Nieuwe inschrijving ontspanningslesjes',
    nameField: 'naam_kind',
    emailField: 'email',
    fields: [
      ...kind,
      {
        name: 'groep',
        label: 'Plaats',
        type: 'radio',
        required: true,
        options: ['Kleuters', '1e, 2e en 3e leerjaar', '4e, 5e en 6e leerjaar'],
      },
      { name: 'school', label: 'School', type: 'text', required: true, half: true },
      { name: 'uitpasnummer', label: 'Uitpasnummer (kansentarief)', type: 'text', half: true },
      ...slot,
    ],
  },
  kampen: {
    id: 'kampen',
    subject: 'Inschrijving kampje',
    nameField: 'naam_kind',
    emailField: 'email',
    fields: [...kind, ...slot],
  },
};
