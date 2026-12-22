// Catalogue Nimatextil.
// Les produits se modifient depuis le CMS (Pages CMS) : un fichier par produit dans src/content/produits/.
// Ce fichier les charge et les met en forme pour le site (accueil, catalogue, fiches produit).
import { getCollection } from 'astro:content';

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
  /** Étiquette de l'emplacement photo, affichée tant qu'il n'y a pas de vraie photo. */
  photo: string;
  /** Chemin de la vraie photo (ex. /uploads/voile-uni.jpg), ajoutée depuis le CMS. */
  image?: string;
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

const entries = await getCollection('produits');

export const products: Product[] = entries
  .filter((e) => e.data.visible)
  .sort((a, b) => a.data.ordre - b.data.ordre || a.data.nom.localeCompare(b.data.nom, 'fr'))
  .map(({ id, data }) => ({
    slug: id,
    name: data.nom,
    category: data.categorie,
    short: data.description,
    dimensions: data.dimensions,
    matiere: data.matiere,
    coloris: data.coloris,
    conditionnement: data.conditionnement,
    minimum: data.minimum,
    disponibilite: data.disponibilite,
    entretien: data.entretien,
    photo: `Photo ${data.nom.toLowerCase()}`,
    image: data.photo || undefined,
  }));

export const byCategory = (c: Category) => products.filter((p) => p.category === c);
