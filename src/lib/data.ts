/* ------------------------------------------------------------------ */
/*  Contenu structuré du site BLOO.                                   */
/*  Tout le contenu répétitif vit ici : une seule source de vérité.   */
/* ------------------------------------------------------------------ */

/* ==================================================================
   ⚠️  LE SITE N'EST PAS PUBLIABLE EN L'ÉTAT.

   Les constantes ci-dessous contiennent des MARQUEURS entre crochets
   (MARQUEUR.*). Chacun attend une donnée réelle que personne ne peut
   déduire du code :

     [SIREN_ACTIF]                nouvelle immatriculation en cours
     [DATE_IMMATRICULATION]       idem
     [CODE_APE]                   attribué à l'immatriculation
     [ADRESSE_EDITEUR]            adresse professionnelle publiable
     [NOM_DIRECTEUR_PUBLICATION]  personne physique, art. 6 III LCEN
     [MOBILE]                     ligne du studio, format E.164
     [DATE_MISE_EN_LIGNE]         date de publication des CGV, une fois
                                  les marqueurs ci-dessus renseignés

   L'ancien SIREN 980 292 510 correspond à une entreprise CESSÉE au
   31/12/2025 (source : registre public INSEE). L'ancien code APE
   déclaré ici, 5320Z, était faux : le code officiel de cette structure
   cessée était 47.91A. Les deux ont été retirés plutôt que corrigés.

   Tant qu'un seul marqueur subsiste, les mentions légales et les CGV
   sont incomplètes et le site ne doit pas être mis en ligne.
   ================================================================== */

/** Rend un marqueur visible et greppable. Jamais une valeur inventée. */
export const MARQUEUR = {
  siren: "[SIREN_ACTIF]",
  immatriculation: "[DATE_IMMATRICULATION]",
  ape: "[CODE_APE]",
  adresse: "[ADRESSE_EDITEUR]",
  directeur: "[NOM_DIRECTEUR_PUBLICATION]",
  mobile: "[MOBILE]",
  dateMiseEnLigne: "[DATE_MISE_EN_LIGNE]",
} as const;

export const CONTACT_EMAIL = "contact@getbloo.fr";
export const SITE_URL = "https://getbloo.fr";
export const CTA_LABEL = "Parlons du projet";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Offres", href: "#offres" },
  { label: "Sites", href: "#sites" },
  { label: "Contenu vidéo", href: "#ugc" },
  { label: "Méthode", href: "#methode" },
  { label: "Le constat", href: "#constat" },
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
  PARCOURS,
  CARE,
  formatOfferPrice,
  formatTierPrice,
  formatCarePrice,
  formatPrice,
  effectivePrice,
  showsStruckPrice,
  depositAmount,
  balanceAmount,
  getOffer,
  ondeDeChocEconomie,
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
  /** Légende courte affichée sur la tuile — un secteur, pas une promesse. */
  label: string;
  src: string | null;
  alt: string;
  width: number;
  height: number;
  /*  Teinte de repère pour CETTE tuile : un filet de 24 px et un très
      léger lavis sous la légende, rien de plus. Choisie une fois par
      image (souvent en reprenant une couleur déjà présente dans le
      visuel), jamais recalculée : l'interface s'adapte à l'image,
      l'image ne change jamais. */
  accent: string;
  /** Une seule tuile à la fois : le créatif vedette, juste après la vidéo. */
  featured?: boolean;
};

/*  Ordre d'affichage — voir UgcShowcase.tsx, où la vidéo est rendue
    avant ce tableau :

      VIDÉO → BURGER (vedette) → les 5 nouveaux créatifs IA → les deux
      créatifs restants du fonds initial.

    « ugc-01 », une femme tenant un sérum en main, a été retiré à la
    demande : son fichier (ugc-01.jpg) n'était référencé nulle part
    ailleurs et a été supprimé avec l'entrée. Le burger passe en
    première position des photos et devient la seule tuile « featured »
    du mur — voir son traitement dédié dans UgcShowcase.tsx. Les deux
    créatifs déjà en place (lampe, pre-workout) n'ont pas été retirés :
    la demande ne portait que sur le sérum, ils rejoignent simplement
    le nouveau système de légendes et de teinte. */
export const UGC_PHOTO_SLOTS: UgcSlot[] = [
  {
    id: "ugc-02",
    label: "Restauration",
    src: "/portfolio/ugc/ugc-02.jpg",
    alt: "Concept publicitaire : plan rapproché d'un burger smashé, sauce en écoulement.",
    width: 1022,
    height: 1536,
    accent: "#2e63ff",
    featured: true,
  },
  {
    id: "ugc-05",
    label: "Parfumerie",
    src: "/portfolio/ugc/424C3332-0BC2-4716-828F-448C87850C80.jpeg",
    alt: "Concept publicitaire : flacon de brume corporelle rose posé sur un cube de glace fleuri, fruits rouges et pivoine.",
    width: 1086,
    height: 1448,
    accent: "#f0a8c9",
  },
  {
    id: "ugc-06",
    label: "Soin du corps",
    src: "/portfolio/ugc/7C29CD2C-33C6-433A-B476-7C7E17AE8D66.jpeg",
    alt: "Concept publicitaire : gel douche BLOO, savon artisanal et serviettes en tons beiges sur fond clair.",
    width: 1086,
    height: 1448,
    accent: "#d9bf95",
  },
  {
    id: "ugc-07",
    label: "Beauté nomade",
    src: "/portfolio/ugc/85E034AB-AFDA-46CA-AD83-A239E26EA6D5.jpeg",
    alt: "Concept publicitaire : main tenant un baume mains BLOO devant le miroir d'un sac à main en cuir cognac.",
    width: 1086,
    height: 1448,
    accent: "#e0a25c",
  },
  {
    id: "ugc-08",
    label: "Beauté",
    src: "/portfolio/ugc/89E1C492-2BD8-4161-9B5F-17EC33D3E408.jpeg",
    alt: "Concept publicitaire : portrait beauté, stick déodorant BLOO violet tenu devant l'œil sur fond jaune.",
    width: 1086,
    height: 1448,
    accent: "#8b3df0",
  },
  {
    id: "ugc-09",
    label: "Boisson & lifestyle",
    src: "/portfolio/ugc/99F07FE0-4AE5-4B40-8665-1202A7E54CC3.jpeg",
    alt: "Concept publicitaire : canette de soda BLOO bleue au sol, skateuse en action à l'arrière-plan.",
    width: 1086,
    height: 1448,
    accent: "#7bd8ff",
  },
  {
    id: "ugc-03",
    label: "Maison & déco",
    src: "/portfolio/ugc/ugc-03.jpg",
    alt: "Concept publicitaire : lampe design allumée sur une table de chevet dans une ambiance chaleureuse.",
    width: 1022,
    height: 1536,
    accent: "#e0a25c",
  },
  {
    id: "ugc-04",
    label: "Sport & nutrition",
    src: "/portfolio/ugc/ugc-04.jpg",
    alt: "Visuel publicitaire pour un pre-workout BLOO Boost : le pot posé dans une rue nocturne, accroche « Énergie. Focus. Performance. ».",
    width: 941,
    height: 1672,
    accent: "#7bd8ff",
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

    Fichier en place : « Final videos.mp4 ». Il remplace « BLOO Hero
    Film v2.mp4 », qui reste dans le dossier sans être référencé.
    Mêmes caractéristiques : 1920×1080, 15 s, aucune piste audio — la
    lecture automatique ne peut donc pas être bloquée pour cause de son.

    Composition, en revanche, différente : l'ancien plan laissait son
    quart gauche vide, le nouveau porte du contenu sur toute la
    largeur. Le recadrage du composant reste ancré à droite, comme
    avant ; voir la note dans HeroVideo.tsx. */
export const HERO_VIDEO = {
  src: "/arriere%20plan%20videos/Final%20videos.mp4",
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
  /*  Voir l'avertissement en tête de fichier : l'ancien SIREN
      980 292 510 désigne une entreprise cessée, il ne peut pas être
      republié. */
  siren: MARQUEUR.siren,
  immatriculation: MARQUEUR.immatriculation,
  ape: MARQUEUR.ape,
  adresse: MARQUEUR.adresse,
  directeurPublication: MARQUEUR.directeur,
  email: CONTACT_EMAIL,
  /*  Franchise en base : régime de droit commun de la micro-entreprise
      tant que les seuils de l'article 293 B du CGI ne sont pas
      dépassés. À revérifier à chaque exercice. */
  tva: "TVA non applicable, article 293 B du Code général des impôts",
} as const;

/*  Hébergeur — informations relevées le 31 août 2026 sur les documents
    officiels de Vercel (Data Processing Addendum, vercel.com/legal/dpa)
    et confirmées par l'en-tête HTTP `server: Vercel` de getbloo.fr.
    Vercel ne publie aucun numéro de téléphone : aucun n'est inventé
    ici, la page renvoie au site officiel. */
export const HEBERGEUR = {
  raisonSociale: "Vercel Inc.",
  forme: "société de droit du Delaware, États-Unis",
  immatriculation: "5857312 (Delaware)",
  adresse: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  site: "https://vercel.com",
  telephone: null,
} as const;

/*  Coordonnées du studio.

    Cette constante s'appelait FONDATEUR et portait un nom et un
    portrait : la section « Qui est derrière BLOO » a été supprimée,
    BLOO se présente comme un studio et non comme une marque
    personnelle. Il ne reste ici que ce qui identifie une structure —
    où elle travaille, quand elle répond, comment la joindre. */
export const STUDIO = {
  mobile: MARQUEUR.mobile,
  zone: "Istres · Bouches-du-Rhône",
  disponibilite: "Du lundi au vendredi, 9 h – 19 h",
} as const;
