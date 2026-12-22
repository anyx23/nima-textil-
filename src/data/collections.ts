// Collections saisonnières et nuancier de l'accueil.
// Modifiables depuis le CMS : « Collections » (src/content/collections/) et « Infos du site » (src/data/infos.json).
import { getCollection } from 'astro:content';
import infos from './infos.json';

export interface Collection {
  slug: string;
  name: string;
  occasion: string;
  status: 'nouvelle' | 'bientot';
  colorCount: string;
  date: string;
  swatches: string[];
  /** Chemin de la photo ajoutée depuis le CMS (ex. /uploads/ramadan.jpg). */
  image?: string;
}

const entries = await getCollection('collections');

export const collections: Collection[] = entries
  .filter((e) => e.data.visible)
  .sort((a, b) => a.data.ordre - b.data.ordre || a.data.nom.localeCompare(b.data.nom, 'fr'))
  .map(({ id, data }) => ({
    slug: id,
    name: data.nom,
    occasion: data.occasion,
    status: data.statut,
    colorCount: data.nombre_coloris,
    date: data.date,
    swatches: data.coloris,
    image: data.photo || undefined,
  }));

/** Nuancier de la nouvelle collection (accueil). */
export const swatches = (infos.nuancier ?? [])
  .filter((s) => s && s.nom && s.couleur)
  .map((s) => ({ name: s.nom, hex: s.couleur }));
