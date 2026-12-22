// Coordonnées de Nimatextil. Tout ce qui est entre crochets reste à compléter.
export const site = {
  name: 'Nimatextil',
  url: 'https://nimatextil.vercel.app', // [DOMAINE]
  // Numéro WhatsApp au format international, chiffres seulement (indicatif 229 + 01XXXXXXXX).
  whatsapp: '2290161961825',
  whatsappDisplay: '+229 01 61 96 18 25',
  address: '[ADRESSE], Cotonou, Bénin',
  mapsUrl: 'https://maps.app.goo.gl/orSQhNcMJHi3mzcb8',
  email: '[EMAIL]',
  hours: '[JOURS ET HEURES]',
  delivery: '[ZONE ET DÉLAIS]',
  quoteDelay: '[DÉLAI]',
  // Un réseau dont le lien est encore entre crochets n'est pas affiché.
  socials: [
    { label: 'Facebook', href: '[FACEBOOK]', icon: 'facebook' },
    { label: 'Instagram', href: '[INSTAGRAM]', icon: 'instagram' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@nimat9407', icon: 'tiktok' },
  ],
} as const;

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
