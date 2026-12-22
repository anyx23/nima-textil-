// Collections saisonnières. `status` : 'nouvelle' (Nouvelle collection) ou 'bientot' (Bientôt disponible).
export interface Collection {
  slug: string;
  name: string;
  occasion: string;
  status: 'nouvelle' | 'bientot';
  colorCount: string;
  date: string;
  swatches: string[];
}

export const collections: Collection[] = [
  {
    slug: 'ramadan',
    name: 'Ramadan',
    occasion: 'le Ramadan',
    status: 'nouvelle', // [À CONFIRMER]
    colorCount: '[X]',
    date: '[DATE]',
    swatches: ['#6B2E2A', '#C8862E', '#D9C3A3', '#EDE4D6'],
  },
  {
    slug: 'tabaski',
    name: 'Tabaski',
    occasion: 'la Tabaski',
    status: 'bientot',
    colorCount: '[X]',
    date: '[DATE]',
    swatches: ['#2F4A3A', '#C8862E', '#EDE4D6', '#3B3F5C'],
  },
  {
    slug: 'fetes',
    name: 'Fêtes',
    occasion: 'les fêtes de fin d’année',
    status: 'bientot',
    colorCount: '[X]',
    date: '[DATE]',
    swatches: ['#6B2E2A', '#3B3F5C', '#D9C3A3', '#C8862E'],
  },
  {
    slug: 'mariages',
    name: 'Mariages',
    occasion: 'les mariages',
    status: 'bientot',
    colorCount: '[X]',
    date: '[DATE]',
    swatches: ['#EDE4D6', '#D9C3A3', '#C8862E', '#6B2E2A'],
  },
];

/** Nuancier de la nouvelle collection (accueil). */
export const swatches = [
  { name: 'Bordeaux', hex: '#6B2E2A' },
  { name: 'Ocre', hex: '#C8862E' },
  { name: 'Sable', hex: '#D9C3A3' },
  { name: 'Vert forêt', hex: '#2F4A3A' },
  { name: 'Bleu nuit', hex: '#3B3F5C' },
  { name: 'Écru', hex: '#EDE4D6' },
];
