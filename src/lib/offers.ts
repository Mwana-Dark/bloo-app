/* ------------------------------------------------------------------ */
/*  Offres et contenu commercial de BLOO — studio de pubs IA.         */
/*                                                                    */
/*  Source unique : COMMERCIAL/PUBS-IA/CONDITIONS-PUBS-IA.txt         */
/*  (version du 15/12/2026).                                          */
/*  Toute modification de prix, de contenu ou de condition se fait     */
/*  d'abord dans ce document, puis ici. Aucun délai n'est promis :     */
/*  il est écrit dans chaque devis.                                    */
/* ------------------------------------------------------------------ */

export type Offer = {
  id: "pub-test" | "croissance" | "studio";
  name: string;
  price: number;
  /** null = paiement unique. */
  period: "mois" | null;
  tagline: string;
  /** Ce qui est livré, ligne par ligne. */
  includes: string[];
  /** Ligne de calcul affichée sous le prix (vérifiable). */
  math?: string;
  commitment: string;
  cta: string;
  featured?: boolean;
  badge?: string;
};

export const OFFERS: Offer[] = [
  {
    id: "pub-test",
    name: "Pub test",
    price: 190,
    period: null,
    tagline: "Pour voir ce que l'IA donne sur votre produit, sans vous engager.",
    includes: [
      "1 vidéo de 15 s",
      "2 formats : 9:16 (Reels, TikTok, Stories) et 4:5 (fil)",
      "3 accroches différentes, donc 3 débuts à tester",
      "Sous-titres incrustés",
      "2 images publicitaires",
      "2 séries de retouches",
      "Droits de diffusion payante inclus",
    ],
    commitment: "Paiement unique. Déduite du 1er mois si vous passez en Croissance ou Studio dans les 30 jours.",
    cta: "Commander ma Pub test",
    badge: "Pour commencer",
  },
  {
    id: "croissance",
    name: "Croissance",
    price: 690,
    period: "mois",
    tagline: "De nouvelles pubs chaque mois, avant que les anciennes ne lassent.",
    includes: [
      "4 vidéos × 3 accroches = 12 variantes",
      "8 images publicitaires",
      "Formats 9:16 et 4:5",
      "Renouvelées chaque mois d'après vos pubs",
      "1 série de retouches par livraison",
      "Droits de diffusion payante inclus",
    ],
    math: "soit 57,50 € la variante vidéo",
    commitment: "Sans engagement : vous arrêtez quand vous voulez (préavis de 15 jours).",
    cta: "Choisir Croissance",
    featured: true,
    badge: "Recommandé",
  },
  {
    id: "studio",
    name: "Studio",
    price: 1290,
    period: "mois",
    tagline: "Le volume pour tester beaucoup, avec un point mensuel sur vos résultats.",
    includes: [
      "8 vidéos × 3 accroches = 24 variantes",
      "16 images publicitaires",
      "Un point mensuel sur vos résultats",
      "Production prioritaire",
      "1 série de retouches par livraison",
      "Droits de diffusion payante inclus",
    ],
    math: "soit 53,75 € la variante vidéo",
    commitment: "Sans engagement : vous arrêtez quand vous voulez (préavis de 15 jours).",
    cta: "Choisir Studio",
  },
];

export const AGENCY_DISCOUNT = 0.25;

/** Prix agence (−25 %) des abonnements, au centime. */
export function agencyPrice(price: number): number {
  return Math.round(price * (1 - AGENCY_DISCOUNT) * 100) / 100;
}

/** 1 290 € ; 517,50 € quand il y a des centimes. */
export function formatPrice(amount: number): string {
  const cents = !Number.isInteger(amount);
  return `${new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount)} €`;
}

/** Offres reconnues par le formulaire (`?offre=`), avec leur libellé. */
export const ENTRY_OFFERS: Record<string, string> = {
  "pub-test": "Pub test · 190 €",
  croissance: "Croissance · 690 € / mois",
  studio: "Studio · 1 290 € / mois",
  agences: "Agences · marque blanche",
  site: "Page ou site internet",
};

export const PAYMENT_TERMS = [
  "Acompte de 40 % à la commande, solde de 60 % à la livraison.",
  "Rien n'est produit avant l'acompte.",
  "Montants nets. TVA non applicable, article 293 B du CGI.",
];

/* ------------------------------------------------------------------ */
/*  Les 8 exemples. Produits et marques inventés, faits par BLOO.      */
/* ------------------------------------------------------------------ */

export type Example = {
  src: string;
  width: number;
  height: number;
  angle: string;
  product: string;
  why: string;
  alt: string;
};

export const EXAMPLES: Example[] = [
  {
    src: "/pubs/08-boisson-story.webp",
    width: 1080,
    height: 1920,
    angle: "Story native",
    product: "Boisson pétillante",
    why: "Le texte « POV » imite une vidéo d'utilisateur : on la lit comme un contenu, pas comme une pub.",
    alt: "Pub au format Story pour une canette bleue « Glou » plongée dans l'eau avec une tranche de citron, texte « POV : il fait 34° et t'as oublié ta gourde ».",
  },
  {
    src: "/pubs/02-basket-sport.webp",
    width: 1080,
    height: 1350,
    angle: "Chiffre choc",
    product: "Chaussure de course",
    why: "Un seul chiffre, énorme : le pouce s'arrête pour comprendre ce que « 260 g » veut dire.",
    alt: "Pub pour une basket de course blanche et bleue suspendue par ses lacets sur fond jaune, titre « 260 g. » et bouton « Je les essaie ».",
  },
  {
    src: "/pubs/03-soin-probleme-solution.webp",
    width: 1080,
    height: 1350,
    angle: "Problème → solution",
    product: "Sérum hydratant",
    why: "La question pose le problème que la cliente vit déjà ; la ligne surlignée donne la réponse.",
    alt: "Pub pour un sérum en flacon de verre près d'une rondelle de concombre, titre « Peau qui tire à 16 h ? 3 gouttes le matin. »",
  },
  {
    src: "/pubs/01-parfum-luxe.webp",
    width: 1080,
    height: 1350,
    angle: "Désir, codes du luxe",
    product: "Eau de parfum",
    why: "Une promesse en deux temps, de la lumière et de l'eau figée : on vend une sensation.",
    alt: "Pub pour un flacon de parfum ambré dans une éclaboussure d'eau sur fond noir, titre « Une goutte. Tout le monde se retourne. »",
  },
  {
    src: "/pubs/05-casque-tech.webp",
    width: 1080,
    height: 1350,
    angle: "Bénéfice + preuves",
    product: "Casque sans fil",
    why: "Un mot pour le bénéfice, trois chiffres pour le prouver, rien d'autre.",
    alt: "Pub pour un casque bleu marine avec un trait de lumière jaune, titre « Silence. » et trois caractéristiques : 40 h, −35 dB, 250 g.",
  },
  {
    src: "/pubs/04-cafe-offre.webp",
    width: 1080,
    height: 1350,
    angle: "Offre + action",
    product: "Café à emporter",
    why: "Le bouton reproduit celui de l'appli : le geste à faire est déjà sous les yeux.",
    alt: "Pub pour un gobelet de café fumant sur un comptoir, titre « Ton café t'attend. Toi, plus la file. » et bouton « Commander ».",
  },
  {
    src: "/pubs/06-bougie-emotion.webp",
    width: 1080,
    height: 1350,
    angle: "Émotion, moment de vie",
    product: "Bougie parfumée",
    why: "On ne décrit pas la bougie : on montre le moment où on a envie de l'allumer.",
    alt: "Pub pour une bougie allumée sur une table de chevet à l'heure bleue, titre « dimanche soir, version douce. »",
  },
  {
    src: "/pubs/07-montre-minimal.webp",
    width: 1080,
    height: 1350,
    angle: "Minimal, prix affiché",
    product: "Montre",
    why: "Une ombre graphique, un prix visible : la pub qualifie l'acheteur avant le clic.",
    alt: "Pub pour une montre en acier à cadran bleu posée sur du béton, titre « Le temps, en bleu profond. » et prix 289 €.",
  },
];

/* ------------------------------------------------------------------ */
/*  Les 3 accroches (section interactive).                             */
/* ------------------------------------------------------------------ */

export const HOOKS = [
  {
    id: "A",
    type: "La situation",
    lines: ["POV : il fait 34°", "et t'as oublié ta gourde"],
  },
  {
    id: "B",
    type: "La question",
    lines: ["Toi aussi tu bois", "trop peu l'été ?"],
  },
  {
    id: "C",
    type: "Le défi",
    lines: ["Zéro sucre.", "Goûte avant de juger."],
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Méthode                                                           */
/* ------------------------------------------------------------------ */

export const STEPS = [
  {
    n: "01",
    title: "Le brief",
    text: "Votre produit, votre client, ce que vous avez le droit d'affirmer. Vous envoyez logo, photos et adresse du site.",
  },
  {
    n: "02",
    title: "Le concept écrit",
    text: "3 accroches, le script de 15 secondes et les plans. Vous validez l'idée avant qu'on produise quoi que ce soit.",
  },
  {
    n: "03",
    title: "La production",
    text: "Après l'acompte de 40 %, on fabrique vidéos et images avec l'IA, à partir de vos éléments. Le délai est écrit dans le devis.",
  },
  {
    n: "04",
    title: "Retouches et livraison",
    text: "Vous recevez les pubs avec un filigrane, demandez vos retouches en une fois, puis récupérez les fichiers propres au solde.",
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ — réponses tirées des conditions, sans promesse de résultat.   */
/* ------------------------------------------------------------------ */

export const FAQ = [
  {
    q: "Les pubs sont vraiment faites avec l'IA ?",
    a: "Oui, à partir de vos éléments : photos du produit, logo, couleurs, site. Le coût des outils d'IA est compris dans le prix. Si une plateforme demande la mention « contenu généré par IA », vous la cochez au moment de publier.",
  },
  {
    q: "Qui apparaît dans les vidéos ?",
    a: "Des personnes créées par l'IA. Aucune ne reproduit une personne réelle sans son accord écrit, et on n'imite ni célébrité, ni marque, ni œuvre connue.",
  },
  {
    q: "Qu'est-ce que je dois fournir ?",
    a: "Votre logo, des photos du produit, l'adresse du site, vos couleurs, et ce que vous avez le droit de dire sur le produit (prix, effets, délais de livraison). Vous garantissez avoir les droits sur ce que vous envoyez.",
  },
  {
    q: "En combien de temps je reçois mes pubs ?",
    a: "Le délai est écrit dans votre devis. Il démarre à la réception de l'acompte et de tous vos éléments. On ne promet aucun autre délai que celui-là.",
  },
  {
    q: "Et si la pub ne me plaît pas ?",
    a: "La Pub test comprend 2 séries de retouches, les abonnements une par livraison ; chaque série est demandée en une fois. Pour la Pub test, si, après les retouches, la deuxième version ne vous convient toujours pas, vous ne payez pas le solde : l'acompte reste acquis et les fichiers sans filigrane ne sont pas livrés.",
  },
  {
    q: "Je peux diffuser les pubs où je veux ?",
    a: "Oui, une fois le paiement complet : réseaux sociaux, site, pubs payantes, sans limite de durée, dans le monde entier, pour la communication de votre marque. La diffusion payante est incluse dans toutes les offres.",
  },
  {
    q: "Vous gérez aussi mes campagnes Meta ?",
    a: "Non. BLOO crée les pubs ; vous (ou votre agence) les diffusez. Vous restez l'annonceur, responsable de votre compte publicitaire et de votre budget.",
  },
  {
    q: "Les résultats sont garantis ?",
    a: "Non, et personne d'honnête ne peut vous le garantir : ventes, clics et coût par achat dépendent aussi de votre offre, de votre site et de votre budget. Notre travail : vous donner des pubs différentes à tester, chaque mois.",
  },
  {
    q: "Pourquoi un filigrane sur les livraisons ?",
    a: "Les pubs portent un filigrane BLOO jusqu'au paiement du solde. Les fichiers propres partent dès que le solde est reçu. Pour les agences, le filigrane indique seulement « APERÇU ».",
  },
  {
    q: "Vous montrerez mes pubs dans votre portfolio ?",
    a: "Jamais sans votre accord écrit. Pour une agence en marque blanche : jamais, sauf accord écrit de l'agence. Les exemples de ce site sont faits sur des produits inventés.",
  },
];
