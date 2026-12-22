// Catalogue Nimatextil. Modifier ici pour mettre à jour le site (accueil, catalogue, fiches produit).
// Les valeurs entre crochets restent à compléter.

export type Category = 'accessoires' | 'linge';

export interface Product {
  slug: string;
  name: string;
  category: Category;
  /** Description courte (cartes et haut de fiche). */
  short: string;
  dimensions: string;
  matiere: string;
  coloris: string[];
  /** Ex. « Lot de 12 » ou « Carton de 50 ». */
  conditionnement: string;
  minimum: string;
  disponibilite: string;
  entretien: string;
  /** Étiquette de l'emplacement photo, en attendant les vraies photos. */
  photo: string;
}

export const categories: Record<Category, { label: string; intro: string }> = {
  accessoires: {
    label: 'Accessoires',
    intro:
      'Des voiles pour la tête et des foulards dans un large choix de coloris, renouvelés à chaque saison. Vendus en lots pour les boutiques et les revendeurs.',
  },
  linge: {
    label: 'Linge maison & pro',
    intro:
      'Du linge résistant, en dimensions standard, pensé pour un usage intensif. Idéal pour les hôtels, les restaurants et la revente.',
  },
};

const TODO = '[À COMPLÉTER]';
const STOCK = 'En stock à Cotonou';

export const products: Product[] = [
  {
    slug: 'voile-uni',
    name: 'Voile uni',
    category: 'accessoires',
    short: 'Voile léger et couvrant, tombé fluide, pour un usage quotidien.',
    dimensions: TODO,
    matiere: TODO,
    coloris: ['Bordeaux', 'Ocre', 'Sable', 'Vert forêt', 'Bleu nuit', 'Écru'],
    conditionnement: 'Lot de [X]',
    minimum: TODO,
    disponibilite: STOCK,
    entretien: TODO,
    photo: 'Photo voile uni',
  },
  {
    slug: 'foulard-imprime',
    name: 'Foulard imprimé',
    category: 'accessoires',
    short: '[DESCRIPTION COURTE À COMPLÉTER]',
    dimensions: TODO,
    matiere: TODO,
    coloris: [TODO],
    conditionnement: 'Lot de [X]',
    minimum: TODO,
    disponibilite: STOCK,
    entretien: TODO,
    photo: 'Photo foulard imprimé',
  },
  {
    slug: 'voile-de-saison',
    name: 'Voile de saison',
    category: 'accessoires',
    short: 'Les coloris de la nouvelle collection, disponibles en lots.',
    dimensions: TODO,
    matiere: TODO,
    coloris: ['Voir la collection en cours'],
    conditionnement: 'Lot de [X]',
    minimum: TODO,
    disponibilite: STOCK,
    entretien: TODO,
    photo: 'Photo voile de saison',
  },
  {
    slug: 'drap',
    name: 'Drap',
    category: 'linge',
    short: '[DESCRIPTION COURTE À COMPLÉTER]',
    dimensions: TODO,
    matiere: TODO,
    coloris: [TODO],
    conditionnement: 'Carton de [X]',
    minimum: TODO,
    disponibilite: STOCK,
    entretien: TODO,
    photo: 'Photo drap',
  },
  {
    slug: 'torchon',
    name: 'Torchon',
    category: 'linge',
    short: '[DESCRIPTION COURTE À COMPLÉTER]',
    dimensions: TODO,
    matiere: TODO,
    coloris: [TODO],
    conditionnement: 'Carton de [X]',
    minimum: TODO,
    disponibilite: STOCK,
    entretien: TODO,
    photo: 'Photo torchon',
  },
  {
    slug: 'produit-linge',
    name: '[PRODUIT LINGE À COMPLÉTER]',
    category: 'linge',
    short: '[DESCRIPTION COURTE À COMPLÉTER]',
    dimensions: TODO,
    matiere: TODO,
    coloris: [TODO],
    conditionnement: 'Carton de [X]',
    minimum: TODO,
    disponibilite: STOCK,
    entretien: TODO,
    photo: 'Photo linge',
  },
];

export const byCategory = (c: Category) => products.filter((p) => p.category === c);
