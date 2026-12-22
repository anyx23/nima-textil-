// Coordonnées de Nimatextil, modifiables depuis le CMS (« Infos du site » = src/data/infos.json).
// Un champ laissé vide s'affiche entre crochets, à compléter.
import infos from './infos.json';

const or = (v: string | undefined | null, fallback: string) => (v && v.trim()) || fallback;

export const site = {
  name: 'Nimatextil',
  url: 'https://nimatextil.vercel.app', // [DOMAINE]
  // Lien WhatsApp : les chiffres du numéro affiché (ex. +229 01 61 96 18 25 → 2290161961825).
  whatsapp: (infos.whatsapp_affiche ?? '').replace(/\D/g, ''),
  whatsappDisplay: or(infos.whatsapp_affiche, '[NUMÉRO]'),
  address: or(infos.adresse, '[ADRESSE]') + ', Cotonou, Bénin',
  mapsUrl: or(infos.lien_maps, 'https://maps.google.com/?q=Cotonou'),
  email: or(infos.email, '[EMAIL]'),
  hours: or(infos.horaires, '[JOURS ET HEURES]'),
  delivery: or(infos.livraison, '[ZONE ET DÉLAIS]'),
  quoteDelay: or(infos.delai_devis, '[DÉLAI]'),
  // Un réseau sans lien n'est pas affiché.
  socials: [
    { label: 'Facebook', href: or(infos.facebook, '[FACEBOOK]'), icon: 'facebook' as const },
    { label: 'Instagram', href: or(infos.instagram, '[INSTAGRAM]'), icon: 'instagram' as const },
    { label: 'TikTok', href: or(infos.tiktok, '[TIKTOK]'), icon: 'tiktok' as const },
  ],
};

export const nav = [
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Collections', href: '/collections' },
  { label: "L'atelier", href: '/atelier' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Lien wa.me avec message prérempli. Sans numéro valide, WhatsApp propose de choisir le destinataire. */
export function waLink(text = ''): string {
  const digits = site.whatsapp.replace(/\D/g, '');
  const query = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export const seo = {
  home: {
    title: 'Nimatextil — Fournisseur textile B2B à Cotonou',
    description:
      'Voiles, foulards, draps et torchons confectionnés au Bénin. Stock disponible, vente en lots aux professionnels.',
  },
  catalogue: {
    title: 'Catalogue — Nimatextil',
    description:
      'Voiles, foulards, draps et torchons en gamme standard. Demandez votre devis selon vos quantités.',
  },
  collections: {
    title: 'Collections de voiles et foulards — Nimatextil',
    description: 'Nouveaux coloris à chaque saison, disponibles en lots pour boutiques et revendeurs.',
  },
  atelier: {
    title: 'Notre atelier à Cotonou — Nimatextil',
    description:
      'Coupe, couture et finitions réalisées au Bénin. Découvrez comment nous préparons vos commandes.',
  },
  devis: {
    title: 'Devenir revendeur — Nimatextil',
    description:
      'Boutique, hôtel ou restaurant : recevez un devis pour vos commandes de textile en lots.',
  },
  contact: {
    title: 'Contact — Nimatextil',
    description: 'Adresse, WhatsApp et horaires de Nimatextil à Cotonou.',
  },
} as const;
