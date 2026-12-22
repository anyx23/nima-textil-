# Nimatextil — Site vitrine B2B

Construis le site vitrine de **Nimatextil**, fournisseur textile B2B basé à Cotonou (Bénin). Le site est en **français**, pensé **mobile d'abord** (beaucoup de visiteurs sur téléphone et en 3G/4G), et sans paiement en ligne : tout mène à une **demande de devis** (formulaire ou WhatsApp).

## 1. Le contexte de la marque

- Le tissu est importé de Chine puis **coupé, cousu et fini à Cotonou**.
- Les produits : **voiles pour la tête, foulards, draps, torchons**, en gamme standard.
- Les clients : boutiques de mode modeste, revendeurs au marché, grossistes, hôtels et maisons d'hôtes, restaurants et maquis.
- La promesse : un fournisseur local fiable. Stock disponible à Cotonou, vente en lots et en cartons, réassort identique, livraison rapide.

**Règles de discours (impératives)**
- Écrire « Confectionné au Bénin ». Ne jamais écrire « tissu béninois » ni « fabriqué au Bénin ».
- **Aucune personnalisation** : ne jamais promettre de sur-mesure, de broderie de logo ou de produit personnalisé.
- **Pas de prix publics** : les prix sont donnés sur devis.
- Pas de chiffres inventés (clients, années, volumes). Ce qui manque reste un placeholder `[EN MAJUSCULES]`.
- Ton moderne, fier et carré. On vouvoie le visiteur. Des phrases courtes et des faits (dimensions, quantités, délais).

## 2. La stack

- **Astro + Tailwind CSS**, site statique : léger et rapide sur mobile. Déploiement sur Vercel.
- Pas de backend. Le formulaire de devis **ouvre WhatsApp** (`https://wa.me/[NUMÉRO]?text=…`) avec un message prérempli à partir des champs remplis.
- Les produits sont décrits dans un fichier de données unique (`src/data/products.ts`), pour pouvoir les modifier facilement.
- Les coordonnées (numéro WhatsApp, adresse, email, horaires, réseaux) sont regroupées dans `src/data/site.ts`.

## 3. L'identité visuelle

| Token | Valeur | Usage |
| --- | --- | --- |
| `lin` | `#F1E9DC` | Fond principal (environ 60 %) |
| `ecru` | `#FBF7F0` | Cartes et fonds alternés |
| `brun` | `#5B3A24` | Couleur de marque : logo, titres, bandes |
| `ocre` | `#C8862E` | Accent : boutons, badges, soulignés (environ 10 %) |
| `cafe` | `#2A1E16` | Texte fort, pied de page, texte posé sur l'ocre |
| `sable` | `#E6D9C4` | Emplacements d'image, fond des onglets |
| `trait` | `#C9B79C` | Bordures, bordure des champs |
| `texte-doux` | `#4A3A2E` | Paragraphes |
| `ocre-texte` | `#8A5A1C` | Sur-titres et liens sur fond clair |

- **Contraste** : sur un bouton ocre, le texte est toujours `cafe` (`#2A1E16`), jamais blanc (le blanc sur ocre ne passe pas le contraste minimum).
- **Polices** : Archivo (titres, 700 à 800) et Inter (texte, 400 à 600), toutes les deux sur Google Fonts. Les sur-titres sont en majuscules, avec un espacement de lettres de 0,12em.
- **Formes** : boutons en pilule (rayon 999px), cartes arrondies (16 à 24px), ombres douces et brunes.
- **Logo** : monogramme « NT » avec étincelles, brodé marron sur beige. Prévoir `public/logo.svg` (placeholder en attendant le vrai fichier) à côté du mot NIMATEXTIL en Archivo 800, avec un espacement de lettres de 0,08em.
- **Motif signature** : une petite étincelle à 8 branches (la même que dans le logo), utilisée comme séparateur ✦ et comme icône.
- **Photos** : à remplacer plus tard. Utiliser des emplacements couleur `sable` avec une étiquette (« Photo atelier », « Photo voile uni »…), en ratios fixes pour éviter que la page saute au chargement.
- **Icônes** : SVG en trait (style Lucide), jamais d'emoji.

## 4. Les pages

Le site compte 6 pages : `/`, `/catalogue`, `/collections`, `/atelier`, `/devis`, `/contact`, plus une page 404. Tous les textes figurent à la section 7.

**Commun à toutes les pages**
- **En-tête collant** : logo, menu (Catalogue · Collections · L'atelier · Contact) et un bouton ocre « Demander un devis ». Sur mobile, le menu se replie en menu burger.
- **Bouton WhatsApp flottant** en bas à droite : rond de 60px, ocre, avec un halo qui pulse.
- **Pied de page** sur fond `cafe` : signature, contact, horaires, liens, réseaux, ©.

**Accueil (`/`)**, dans cet ordre :
1. **Bandeau principal** en 2 colonnes : texte à gauche, photo à droite avec un badge flottant « En stock à Cotonou » et un point vert. Dans le titre, le dernier mot change toutes les 2,2 s.
2. **Bande défilante** sur fond brun : les arguments séparés par ✦, en boucle infinie.
3. **Notre gamme** : onglets Accessoires / Linge maison & pro, avec 3 cartes produit par onglet.
4. **Nouvelle collection** : nuancier de 6 pastilles cliquables (Bordeaux `#6B2E2A`, Ocre `#C8862E`, Sable `#D9C3A3`, Vert forêt `#2F4A3A`, Bleu nuit `#3B3F5C`, Écru `#EDE4D6`). Le grand aperçu à droite prend la couleur choisie et affiche son nom.
5. **L'atelier** : photo et 3 étapes numérotées.
6. **Nos clients** : 5 étiquettes en pilule.
7. **Appel à l'action** sur fond brun : titre et texte à gauche, formulaire de devis à droite.

**Catalogue (`/catalogue`)** : filtres Tout / Accessoires / Linge, puis une grille de cartes produit. Chaque carte mène à une fiche produit (`/catalogue/[slug]`) qui reprend les champs de la fiche type (section 7), avec un bouton « Ajouter à ma demande de devis ». Ce bouton ajoute le produit à une liste gardée en `localStorage` et reprise dans le formulaire de devis.

**Collections (`/collections`)** : un bloc par collection (Ramadan, Tabaski, Fêtes, Mariages), avec une étiquette « Nouvelle collection » ou « Bientôt disponible », puis un bandeau « Être prévenu » qui renvoie vers WhatsApp.

**L'atelier (`/atelier`)** : histoire, 4 étapes et 3 engagements.

**Devis (`/devis`)** : arguments, « Comment ça marche » en 3 étapes, puis le formulaire.

**Contact (`/contact`)** : coordonnées, horaires, zone de livraison, bouton WhatsApp et carte (une image ou un lien Google Maps suffit, pas d'iframe lourde).

## 5. Les interactions et animations

- **Entrée** : titre, texte et boutons du bandeau apparaissent en fondu, du bas vers le haut, en 0,8 s, avec 0,1 s de décalage entre chaque élément.
- **Au défilement** : chaque section apparaît en fondu. Utiliser `animation-timeline: view()` avec repli `IntersectionObserver`.
- **Boutons** : au survol, ils montent de 2px et prennent une ombre.
- **Cartes** : au survol, elles montent de 6px, leur ombre grandit et l'image zoome à 105 %.
- **Liens du menu** : un trait ocre se dessine sous le lien, de gauche à droite.
- **Étapes de l'atelier** : au survol, fond `ecru` et décalage de 6px vers la droite.
- **Étiquettes clients** : au survol, elles se remplissent en brun avec le texte en écru.
- **Étincelle du sur-titre** : rotation lente et continue (8 s).
- **Formulaire** : à l'envoi, il est remplacé par une confirmation avec une coche verte, un message et un lien « Faire une autre demande ». WhatsApp s'ouvre dans un nouvel onglet.
- **Réduction des animations** : si `prefers-reduced-motion: reduce`, toutes les animations et transitions sont coupées.
- **Pas de bibliothèque d'animation lourde** : CSS d'abord, et un peu de JavaScript seulement pour les onglets, le nuancier, le mot animé et le formulaire.

## 6. Qualité attendue

- **Responsive** de 375px à 1440px : aucun débordement horizontal, contenu limité à 1200px de large et centré.
- **Accessibilité** : vrais `<button>`, `<a>`, `<label>` ; focus visible avec un contour ocre ; `aria-label` sur les boutons sans texte ; onglets avec `role="tablist"` et `aria-selected` ; cibles tactiles d'au moins 44px ; contraste du texte d'au moins 4,5:1.
- **Performance** : Lighthouse mobile au-dessus de 90. Images en WebP avec `width` et `height` définis, polices en `display=swap`.
- **SEO** : `<title>` et meta description par page (section 7), `lang="fr"`, balises Open Graph, `sitemap.xml`.

## 7. Les textes (à utiliser tels quels)

### Accueil
- **Sur-titre** : Fournisseur textile B2B · Cotonou
- **Titre** : Confectionné au Bénin. Prêt pour vos **commandes**. Le mot en gras alterne en boucle avec boutiques, hôtels et restaurants, en couleur ocre.
- **Texte** : Voiles, foulards, draps et torchons coupés et cousus dans notre atelier. Une gamme standard en stock, vendue en lots aux professionnels.
- **Boutons** : Demander un devis · Voir le catalogue
- **Badge** : En stock à Cotonou
- **Bande défilante** : Stock disponible à Cotonou ✦ Vente en lots et en cartons ✦ Livraison rapide ✦ Réassort identique ✦ Confectionné au Bénin
- **Gamme**
  - Sur-titre : Notre gamme
  - Titre : Deux familles, un seul fournisseur
  - Accessoires : Voiles pour la tête et foulards. Un large nuancier de coloris et des nouveautés à chaque saison.
  - Linge maison & pro : Draps et torchons résistants, en dimensions standard, pour hôtels, restaurants et revendeurs.
  - Lien : Voir tout le catalogue →
- **Collection**
  - Étiquette : Nouvelle collection
  - Titre : Voiles [NOM DE LA SAISON]
  - Texte : Les nouveaux coloris de la saison, disponibles en lots. Touchez une couleur pour la voir en grand.
  - Libellé sous le nuancier : Coloris : [nom]
  - Bouton : Commander ce coloris
- **Atelier**
  - Titre : Du rouleau à votre commande
  - Texte : Le tissu arrive en rouleaux. Tout le reste se fait ici, à Cotonou, par notre équipe.
  - Étape 1, Sélection du tissu : Matières choisies pour leur tenue et leurs coloris.
  - Étape 2, Coupe et couture : Dimensions standard, finitions soignées.
  - Étape 3, Contrôle et conditionnement : Pliés, comptés et mis en lots, prêts à livrer.
- **Clients**
  - Titre : Ils se fournissent chez nous
  - Étiquettes : Boutiques de mode modeste · Revendeurs au marché · Grossistes · Hôtels et maisons d'hôtes · Restaurants et maquis
- **Appel à l'action**
  - Titre : Devenez revendeur Nimatextil
  - Texte : Dites-nous ce qu'il vous faut et en quelle quantité. Nous vous répondons avec un devis.
  - Lien : Plutôt WhatsApp ?

### Catalogue
- **Titre** : Notre catalogue
- **Texte** : Une gamme standard, toujours la même d'une commande à l'autre. Choisissez vos produits, indiquez vos quantités, nous vous envoyons un devis.
- **Note** : Les prix sont communiqués sur devis, selon les quantités commandées.
- **Voiles et foulards** : Des voiles pour la tête et des foulards dans un large choix de coloris, renouvelés à chaque saison. Vendus en lots pour les boutiques et les revendeurs.
- **Draps et torchons** : Du linge résistant, en dimensions standard, pensé pour un usage intensif. Idéal pour les hôtels, les restaurants et la revente.
- **Champs d'une fiche produit** : nom, description courte, dimensions, matière, coloris disponibles, conditionnement (lot ou carton de [X]), minimum de commande, disponibilité (« En stock à Cotonou »), entretien.
- **Produits de départ** (placeholders) :
  - Voile uni (Accessoires) : « Voile léger et couvrant, tombé fluide, pour un usage quotidien. »
  - Foulard imprimé (Accessoires)
  - Drap (Linge)
  - Torchon (Linge)
  - Dimensions, matières et quantités : `[À COMPLÉTER]`.

### Collections
- **Titre** : Nos collections
- **Texte** : À chaque saison, de nouveaux coloris de voiles et de foulards. Réservez vos lots tôt pour être servis avant la forte demande.
- **Bloc collection**
  - Titre : Collection [NOM]
  - Texte : [X] nouveaux coloris pensés pour [OCCASION]. Disponibles en lots dès le [DATE].
  - Bouton : Réserver mes lots
- **Bandeau** : Ne ratez pas les prochaines collections. Recevez nos nouveautés sur WhatsApp. Bouton : Être prévenu

### L'atelier
- **Titre** : Du rouleau à votre commande
- **Texte** : Notre tissu est importé, mais tout ce qui fait la qualité d'un produit fini se passe ici, à Cotonou : la coupe, la couture, les finitions et le contrôle.
- **Histoire** : Nimatextil est né d'un constat simple : les professionnels béninois ont besoin d'un fournisseur textile proche, réactif et fiable. Plutôt que d'attendre un conteneur ou de commander à l'étranger, nos clients trouvent chez nous une gamme prête, en stock, confectionnée par une équipe locale. [À PERSONNALISER]
- **Étapes**
  1. Sélection du tissu : nous choisissons des matières pour leur tenue, leur toucher et la richesse de leurs coloris.
  2. Coupe : chaque pièce est coupée aux dimensions standard de notre gamme, pour une régularité d'une commande à l'autre.
  3. Couture et finitions : ourlets, coutures et finitions sont réalisés dans notre atelier.
  4. Contrôle et conditionnement : chaque lot est vérifié, plié, compté et emballé, prêt à livrer.
- **Engagements**
  - Qualité constante : le même produit à chaque réassort.
  - Stock local : pas d'attente d'import.
  - Emploi local : une équipe de confection basée à Cotonou.

### Devis
- **Titre** : Devenez revendeur Nimatextil
- **Texte** : Boutique, revendeur, hôtel ou restaurant : dites-nous ce qu'il vous faut et en quelle quantité. Nous vous répondons avec un devis sous [DÉLAI].
- **Pourquoi nous**
  - Stock disponible à Cotonou, sans attente d'import
  - Une gamme standard, identique à chaque réassort
  - Vente en lots et en cartons, adaptée aux professionnels
  - Un interlocuteur joignable directement sur WhatsApp
- **Comment ça marche**
  1. Vous envoyez votre demande.
  2. Nous vous envoyons un devis selon vos quantités.
  3. Vous validez, nous préparons et livrons.
- **Champs du formulaire**
  - Nom et prénom (obligatoire)
  - Nom de votre entreprise
  - Vous êtes : Boutique, Revendeur / grossiste, Hôtel, Restaurant ou Autre
  - Numéro WhatsApp
  - Ville de livraison
  - Produits et quantités, avec l'exemple « 5 lots de voiles unis, 2 cartons de torchons ». Ce champ est prérempli avec les produits ajoutés depuis le catalogue.
- **Bouton** : Envoyer ma demande de devis
- **Confirmation** : Demande envoyée. Nous vous recontactons très vite avec votre devis.
- **Message WhatsApp prérempli** : « Bonjour Nimatextil, je souhaite recevoir un devis pour : » suivi des champs du formulaire.

### Contact
- **Titre** : Nous contacter
- **Texte** : Une question sur un produit, un stock ou une livraison ? Notre équipe vous répond.
- **Coordonnées** : [ADRESSE], Cotonou, Bénin · WhatsApp [NUMÉRO] · [EMAIL]
- **Horaires** : [JOURS ET HEURES]
- **Livraison** : [ZONE ET DÉLAIS]
- **Bouton** : Écrire sur WhatsApp

### Textes communs
- **Signature du pied de page** : Confectionné au Bénin. Prêt pour vos commandes.
- **Mention** : © 2026 Nimatextil. Tous droits réservés.
- **Réseaux** : [FACEBOOK] · [INSTAGRAM] · [TIKTOK]
- **Page 404** : Cette page n'existe pas ou a été déplacée. Lien : Retour à l'accueil →

### SEO

| Page | `<title>` | Meta description |
| --- | --- | --- |
| Accueil | Nimatextil — Fournisseur textile B2B à Cotonou | Voiles, foulards, draps et torchons confectionnés au Bénin. Stock disponible, vente en lots aux professionnels. |
| Catalogue | Catalogue — Nimatextil | Voiles, foulards, draps et torchons en gamme standard. Demandez votre devis selon vos quantités. |
| Collections | Collections de voiles et foulards — Nimatextil | Nouveaux coloris à chaque saison, disponibles en lots pour boutiques et revendeurs. |
| L'atelier | Notre atelier à Cotonou — Nimatextil | Coupe, couture et finitions réalisées au Bénin. Découvrez comment nous préparons vos commandes. |
| Devis | Devenir revendeur — Nimatextil | Boutique, hôtel ou restaurant : recevez un devis pour vos commandes de textile en lots. |
| Contact | Contact — Nimatextil | Adresse, WhatsApp et horaires de Nimatextil à Cotonou. |

## 8. Ordre de travail

1. Initialiser le projet Astro et Tailwind, puis déclarer les tokens de couleur et les polices dans la config.
2. Créer le layout commun : en-tête, pied de page, bouton WhatsApp flottant.
3. Construire l'accueil et le valider sur mobile (375px) et sur desktop (1440px).
4. Construire le catalogue et les fiches produit à partir de `products.ts`.
5. Construire les autres pages, puis le formulaire relié à WhatsApp et la liste de devis.
6. Passer les contrôles d'accessibilité, de performance et de SEO, puis lister les placeholders `[ ]` restants.
