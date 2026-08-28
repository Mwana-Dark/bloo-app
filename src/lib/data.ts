/* ------------------------------------------------------------------ */
/*  Contenu structuré du site BLOO.                                   */
/*  Tout le contenu répétitif vit ici : une seule source de vérité.   */
/* ------------------------------------------------------------------ */

export const CONTACT_EMAIL = "contact@getbloo.fr";
export const SITE_URL = "https://getbloo.fr";
export const CTA_LABEL = "Parlons du projet";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Offres", href: "#offres" },
  { label: "Sites", href: "#sites" },
  { label: "Contenu vidéo", href: "#ugc" },
  { label: "Méthode", href: "#methode" },
  { label: "Avis", href: "#avis" },
] as const;

export type Service = {
  index: string;
  title: string;
  hook: string;
  description: string;
  benefit: string;
};

export const SERVICES: Service[] = [
  {
    index: "01",
    title: "Sites internet",
    hook: "Des sites qui donnent envie de cliquer.",
    description:
      "Conception sur mesure, rapide et pensée mobile d'abord. Chaque page a un rôle : capter, rassurer, faire avancer.",
    benefit: "Une vitrine qui travaille pour vous, même quand vous dormez.",
  },
  {
    index: "02",
    title: "Contenu vidéo",
    hook: "Des vidéos regardées jusqu'au bout.",
    description:
      "Vidéos verticales, formats courts, contenus publicitaires. Écrits, tournés et montés pour les codes de chaque plateforme.",
    benefit: "Votre marque devient visible là où vos clients passent leur temps.",
  },
  {
    index: "03",
    title: "Site + contenu vidéo",
    hook: "La machine complète.",
    description:
      "Le site qui convertit et le contenu qui y amène du monde. Une seule direction créative, un seul objectif : des clients.",
    benefit: "L'attention captée n'est plus perdue : elle atterrit chez vous.",
  },
];

/*  Les offres vivent dans leur propre fichier : prix, paliers, règle
    d'acompte et sélecteurs y forment un ensemble cohérent. Ré-exporté
    ici pour que les imports existants continuent de fonctionner. */
export {
  OFFERS,
  PRIMARY_OFFERS,
  SECONDARY_OFFERS,
  COMMITMENTS,
  QUOTE_REQUIRED,
  formatStartingPrice,
  formatPrice,
  depositAmount,
  balanceAmount,
  getOffer,
} from "./offers";
export type { Offer, OfferTier, BillingType } from "./offers";

/*  Portfolio sites : 4 réalisations, images 3:2 dans
    /public/portfolio/sites/. Pour en ajouter une, déposer le fichier
    puis compléter ce tableau.  */
export type SiteSlot = {
  id: string;
  label: string;
  sector: string;
  src: string | null;
  alt: string;
};

export const SITE_IMAGE_RATIO = { width: 1536, height: 1024 };

export const SITE_SLOTS: SiteSlot[] = [
  {
    id: "site-01",
    label: "Projet 01",
    sector: "Immobilier d'exception",
    src: "/portfolio/sites/site-01.jpg",
    alt: "Page d'accueil d'un site immobilier haut de gamme, villa contemporaine au coucher du soleil.",
  },
  {
    id: "site-02",
    label: "Projet 02",
    sector: "Mode & prêt-à-porter",
    src: "/portfolio/sites/site-02.jpg",
    alt: "Page d'accueil d'une boutique de mode, visuel éditorial d'une nouvelle collection.",
  },
  {
    id: "site-03",
    label: "Projet 03",
    sector: "Restauration",
    src: "/portfolio/sites/site-03.jpg",
    alt: "Page d'accueil d'un restaurant de burgers, photographie culinaire en gros plan.",
  },
  {
    id: "site-04",
    label: "Projet 04",
    sector: "Agence digitale",
    src: "/portfolio/sites/site-04.jpg",
    alt: "Page d'accueil d'une agence digitale, mise en scène d'un ordinateur portable en lumière bleue.",
  },
];

/*  UGC : photos verticales + 1 vidéo.
    Photos → /public/portfolio/ugc/
    Vidéo  → /public/portfolio/video/ (H.264/MP4 : le HEVC en .mov
    n'est lu ni par Chrome ni par Firefox).  */
/*  `width` et `height` portent les dimensions natives : les tuiles du
    carousel prennent ce rapport exact, donc aucun visuel n'est recadré
    et les textes qu'ils contiennent restent entiers.  */
export type UgcSlot = {
  id: string;
  label: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

export const UGC_PHOTO_SLOTS: UgcSlot[] = [
  {
    id: "ugc-01",
    label: "Contenu 01",
    src: "/portfolio/ugc/ugc-01.jpg",
    alt: "Contenu de marque : présentation en main d'un sérum cosmétique face à l'océan au coucher du soleil.",
    width: 1024,
    height: 1536,
  },
  {
    id: "ugc-02",
    label: "Contenu 02",
    src: "/portfolio/ugc/ugc-02.jpg",
    alt: "Contenu de marque : plan rapproché d'un burger smashé, sauce en écoulement.",
    width: 1022,
    height: 1536,
  },
  {
    id: "ugc-03",
    label: "Contenu 03",
    src: "/portfolio/ugc/ugc-03.jpg",
    alt: "Contenu de marque : lampe design allumée sur une table de chevet dans une ambiance chaleureuse.",
    width: 1022,
    height: 1536,
  },
  {
    id: "ugc-04",
    label: "Contenu 04",
    src: "/portfolio/ugc/ugc-04.jpg",
    alt: "Visuel publicitaire pour un pre-workout BLOO Boost : le pot posé dans une rue nocturne, accroche « Énergie. Focus. Performance. ».",
    width: 941,
    height: 1672,
  },
];

export const UGC_VIDEO = {
  id: "ugc-video-01",
  src: "/portfolio/video/ugc-video-01.mp4" as string | null,
  poster: "/portfolio/video/ugc-video-01-poster.jpg" as string | null,
  /* Dimensions intrinsèques : réservent la place et évitent le CLS. */
  width: 540,
  height: 960,
  label: "Vidéo produite par BLOO",
};

/*  Film du hero. Le dossier porte des espaces : le chemin est donc
    encodé en pourcents pour rester une URL valide. Le fichier n'est
    ni renommé ni déplacé.

    Composition du plan (1920×1080, H.264, 15 s, sans piste audio) :
    le sujet — un portable et un téléphone — occupe la bande droite,
    entre 43 % et 98 % de la largeur ; le quart gauche est du navy
    vide. D'où le recadrage en 4:3 ancré à droite dans le composant :
    on retire une zone sans contenu et le sujet gagne en présence,
    sans jamais déformer l'image.

    Aucune piste audio dans le fichier : la lecture automatique ne
    peut donc pas être bloquée pour cause de son. */
export const HERO_VIDEO = {
  src: "/arriere%20plan%20videos/BLOO%20Hero%20Film%20v2.mp4",
  /*  Poster de 11 Ko tiré de la toute première image du film — un
      navy quasi vide. Deux effets : le cadre n'est jamais un trou noir
      pendant que le film se télécharge, et comme c'est exactement
      l'image de départ, le passage au film ne produit aucun saut.  */
  poster: "/arriere%20plan%20videos/bloo-hero-poster.jpg",
  width: 1920,
  height: 1080,
} as const;

export type Manifesto = {
  word: string;
  text: string;
};

export const WHY_BLOO: Manifesto[] = [
  {
    word: "ATTENTION",
    text: "On ne cherche pas à être beau. On cherche à être remarqué. La beauté vient ensuite, et elle vient bien.",
  },
  {
    word: "CONVERSION",
    text: "Un site n'est pas une décoration. Chaque écran a une mission : faire avancer le prospect d'un pas.",
  },
  {
    word: "CONTENU",
    text: "Une marque qui ne publie rien devient invisible. On produit ce qui la garde vivante dans les têtes.",
  },
  {
    word: "DESIGN",
    text: "Votre identité doit être reconnaissable avant même qu'on lise votre nom. C'est ça, une marque.",
  },
];

export type Step = {
  index: string;
  title: string;
  text: string;
};

export const METHOD_STEPS: Step[] = [
  {
    index: "01",
    title: "On comprend",
    text: "Votre marché, vos clients, ce qui vous rend différent. Pas de création sans lecture du terrain.",
  },
  {
    index: "02",
    title: "On conçoit",
    text: "Direction artistique, structure, messages. La stratégie prend une forme visible.",
  },
  {
    index: "03",
    title: "On produit",
    text: "Site, contenus, vidéos. Vite, proprement, sans sacrifier le niveau d'exigence.",
  },
  {
    index: "04",
    title: "On lance",
    text: "Mise en ligne, diffusion, premiers signaux. Votre marque commence à émettre.",
  },
  {
    index: "05",
    title: "On optimise",
    text: "On regarde ce qui capte, on coupe ce qui dort, on renforce ce qui convertit.",
  },
];

export const CHAIN = [
  { word: "Attention", text: "On vous fait remarquer." },
  { word: "Image", text: "On vous rend crédible." },
  { word: "Contenu", text: "On vous garde présent." },
  { word: "Confiance", text: "On vous fait choisir." },
  { word: "Conversion", text: "On vous fait signer." },
] as const;

/*  Verre cassé : les fissures que personne ne regarde en face.  */
export const CRACKS_LABELS = [
  "site qui dort",
  "contenu invisible",
  "zéro conversion",
] as const;

export const LEGAL = {
  brand: "BLOO",
  status: "Entreprise individuelle (micro-entreprise)",
  siren: "980 292 510",
  ape: "5320Z",
  email: CONTACT_EMAIL,
} as const;
