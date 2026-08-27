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
  { label: "UGC", href: "#ugc" },
  { label: "Méthode", href: "#methode" },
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
    title: "UGC & contenu",
    hook: "Des vidéos regardées jusqu'au bout.",
    description:
      "Vidéos UGC, formats verticaux, contenus publicitaires. Écrits, tournés et montés pour les codes de chaque plateforme.",
    benefit: "Votre marque devient visible là où vos clients passent leur temps.",
  },
  {
    index: "03",
    title: "Site + UGC",
    hook: "La machine complète.",
    description:
      "Le site qui convertit et le contenu qui y amène du monde. Une seule direction créative, un seul objectif : des clients.",
    benefit: "L'attention captée n'est plus perdue : elle atterrit chez vous.",
  },
];

export type Offer = {
  id: string;
  index: string;
  name: string;
  /* Ce que l'offre contient, en clair : lisible avant même la
     promesse, pour que le visiteur situe l'offre en un coup d'œil. */
  category: string;
  tagline: string;
  description: string;
  includes: string[];
  benefit: string;
  price: string;
  featured?: boolean;
};

/*  Nomenclature "diffusion" : exister, émettre, tout secouer.
    Aucun prix officiel n'existe : tout est sur devis.  */
export const OFFERS: Offer[] = [
  {
    id: "presence",
    index: "01",
    name: "PRÉSENCE",
    category: "Site internet",
    tagline: "Votre marque existe enfin en ligne.",
    description:
      "Un site sur mesure, rapide et crédible, construit autour de votre identité et de vos clients.",
    includes: [
      "Conception et design sur mesure",
      "Copywriting orienté conversion",
      "Responsive mobile parfait",
      "SEO de base et performances",
      "Mise en ligne accompagnée",
    ],
    benefit: "Le socle : sans lui, tout le reste tombe.",
    price: "Sur devis",
  },
  {
    id: "signal",
    index: "02",
    name: "SIGNAL",
    category: "UGC & contenu",
    tagline: "Votre marque se met à émettre.",
    description:
      "Des contenus UGC et publicitaires qui parlent le langage des plateformes et de vos clients.",
    includes: [
      "Scripts et angles créatifs",
      "Production de vidéos UGC",
      "Formats verticaux natifs",
      "Déclinaisons publicitaires",
      "Direction créative dédiée",
    ],
    benefit: "Sans signal, même la meilleure marque reste muette.",
    price: "Sur devis",
  },
  {
    id: "onde-de-choc",
    index: "03",
    name: "ONDE DE CHOC",
    category: "Site + UGC",
    tagline: "Tout, en même temps, dans le même sens.",
    description:
      "Le site qui convertit et le contenu qui l'alimente, pilotés par une seule direction créative. C'est l'offre qu'on recommande, parce que c'est comme ça que l'attention devient des clients.",
    includes: [
      "Tout PRÉSENCE",
      "Tout SIGNAL",
      "Calendrier de contenu",
      "Cohérence de marque totale",
      "Optimisation continue",
    ],
    benefit: "Une marque qui capte, convainc et convertit en continu.",
    price: "Sur devis",
    featured: true,
  },
];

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
    label: "UGC 01",
    src: "/portfolio/ugc/ugc-01.jpg",
    alt: "Contenu UGC : présentation en main d'un sérum cosmétique face à l'océan au coucher du soleil.",
    width: 1024,
    height: 1536,
  },
  {
    id: "ugc-02",
    label: "UGC 02",
    src: "/portfolio/ugc/ugc-02.jpg",
    alt: "Contenu UGC : plan rapproché d'un burger smashé, sauce en écoulement.",
    width: 1022,
    height: 1536,
  },
  {
    id: "ugc-03",
    label: "UGC 03",
    src: "/portfolio/ugc/ugc-03.jpg",
    alt: "Contenu UGC : lampe design allumée sur une table de chevet dans une ambiance chaleureuse.",
    width: 1022,
    height: 1536,
  },
  {
    id: "ugc-04",
    label: "UGC 04",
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
  label: "Vidéo UGC produite par BLOO",
};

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
