/* ------------------------------------------------------------------ */
/*  Offres BLOO — source unique de vérité.                            */
/*                                                                    */
/*  Aucun prix ne doit être écrit dans un composant : tout passe par   */
/*  ce fichier et par les formateurs ci-dessous. Les montants sont     */
/*  stockés en nombre (unité : euro) pour rester calculables, et mis   */
/*  en forme à l'affichage.                                           */
/*                                                                    */
/*  Les identifiants Stripe sont volontairement vides : le paiement    */
/*  sera branché dans un second temps. Aucune clé ni secret ici.       */
/* ------------------------------------------------------------------ */

export type BillingType = "one-time" | "recurring";

export type Offer = {
  id: string;
  /** Numéro affiché sur la carte (01, 02, 03). */
  index: string;
  name: string;
  /** Ce que l'offre est, en clair, juste sous le nom. Obligatoire. */
  subtitle: string;
  tagline: string;
  description: string;
  features: string[];
  /** Bénéfice de fond, une ligne, affiché en pied de carte. */
  benefit: string;
  /** Prix plancher. `null` quand l'offre se chiffre uniquement sur devis. */
  startingPrice: number | null;
  currency: "EUR";
  billingType: BillingType;
  /** Cadence affichée pour les offres récurrentes ("mois"). */
  billingPeriod?: string;
  /** Carte affichée dans la section Offres de la page d'accueil. */
  isPrimary: boolean;
  /** Interrupteur : une offre désactivée disparaît de toute la page. */
  isEnabled: boolean;
  /** Mise en avant visuelle « Le choix BLOO ». */
  isHighlighted: boolean;
  /** À remplir quand le paiement sera branché. */
  stripePriceId: string;
  /** Paliers internes, jamais présentés comme des offres distinctes. */
  tiers?: OfferTier[];
};

export type OfferTier = {
  id: string;
  name: string;
  /** Volume mensuel indicatif, formulé sans promesse de résultat. */
  volume: string;
  description: string;
  startingPrice: number;
  isEnabled: boolean;
  stripePriceId: string;
};

/* ------------------------------------------------------------------ */
/*  Règle de paiement : moitié à la commande, solde à la livraison.    */
/*  Ne s'applique qu'aux prestations ponctuelles — un abonnement se    */
/*  prélève en entier à chaque échéance.                              */
/* ------------------------------------------------------------------ */

export const DEPOSIT_RATE = 0.5;

export function depositAmount(offer: Offer): number | null {
  if (offer.billingType === "recurring" || offer.startingPrice === null) return null;
  return Math.round(offer.startingPrice * DEPOSIT_RATE);
}

export function balanceAmount(offer: Offer): number | null {
  const deposit = depositAmount(offer);
  return deposit === null || offer.startingPrice === null
    ? null
    : offer.startingPrice - deposit;
}

/* ------------------------------------------------------------------ */
/*  Mise en forme                                                     */
/* ------------------------------------------------------------------ */

const eur = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return eur.format(amount);
}

/** « À partir de 790 € », « À partir de 59 € / mois », « Sur devis ». */
export function formatStartingPrice(offer: Offer): string {
  if (offer.startingPrice === null) return "Sur devis";
  const price = formatPrice(offer.startingPrice);
  return offer.billingPeriod
    ? `À partir de ${price} / ${offer.billingPeriod}`
    : `À partir de ${price}`;
}

/* ------------------------------------------------------------------ */
/*  Les offres                                                        */
/* ------------------------------------------------------------------ */

export const OFFERS: Offer[] = [
  {
    id: "presence",
    index: "01",
    name: "PRÉSENCE",
    subtitle: "Site internet",
    tagline: "Un site qui donne immédiatement confiance.",
    description:
      "Un site sur mesure, construit autour de votre identité et de vos clients, où chaque écran a un rôle : rassurer, puis faire avancer.",
    features: [
      "Site internet sur mesure",
      "Design personnalisé",
      "Responsive mobile, tablette et desktop",
      "Architecture UX pensée pour la conversion",
      "Animations et micro-interactions",
      "CTA stratégiques",
      "Formulaire de contact",
      "Intégration des réseaux sociaux",
      "SEO technique de base",
      "Métadonnées et favicon",
      "Optimisation des performances",
      "Mise en ligne",
      "2 cycles de modifications",
    ],
    benefit: "Le socle : sans lui, tout le reste tombe.",
    startingPrice: 790,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: true,
    isEnabled: true,
    isHighlighted: false,
    stripePriceId: "",
  },
  {
    id: "signal",
    index: "02",
    name: "SIGNAL",
    subtitle: "Contenu vidéo",
    tagline: "Faites du bruit. Pas du contenu.",
    description:
      "Des concepts, des accroches et une direction créative avant tout. On écrit, on produit, on monte, on décline : ce que vous récupérez, ce sont des vidéos qu'on regarde jusqu'au bout.",
    features: [
      "Concepts et angles créatifs",
      "Accroches travaillées pour les premières secondes",
      "Storytelling et direction créative",
      "Production et montage",
      "Formats verticaux natifs",
      "Variations créatives pour tester",
    ],
    benefit: "Sans signal, même la meilleure marque reste muette.",
    startingPrice: 390,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: true,
    isEnabled: true,
    isHighlighted: false,
    stripePriceId: "",
    /* Paliers internes : ils structurent le devis et le futur tunnel,
       jamais la navigation. Ils ne sont pas affichés sur la page. */
    tiers: [
      {
        id: "signal-start",
        name: "SIGNAL START",
        volume: "3 vidéos",
        description: "Pour tester un angle et voir ce que ça donne.",
        startingPrice: 390,
        isEnabled: true,
        stripePriceId: "",
      },
      {
        id: "signal-flow",
        name: "SIGNAL FLOW",
        volume: "8 vidéos par mois",
        description: "Le rythme de croisière : de quoi exister en continu.",
        startingPrice: 890,
        isEnabled: true,
        stripePriceId: "",
      },
      {
        id: "signal-domination",
        name: "SIGNAL DOMINATION",
        volume: "20 vidéos par mois",
        description: "Production régulière et volumineuse, pour occuper le terrain.",
        startingPrice: 1890,
        isEnabled: true,
        stripePriceId: "",
      },
    ],
  },
  {
    id: "onde-de-choc",
    index: "03",
    name: "ONDE DE CHOC",
    subtitle: "Site + contenu",
    tagline: "Votre marque partout où elle doit être.",
    description:
      "Le site et le contenu conçus ensemble : même identité, même direction artistique, même ton, même logique de conversion. Ce n'est pas deux prestations côte à côte, c'est une seule marque qui parle d'une seule voix.",
    features: [
      "Tout PRÉSENCE",
      "Tout SIGNAL",
      "Direction artistique unique sur les deux",
      "Message et ton alignés partout",
      "Parcours de conversion cohérent du contenu au site",
    ],
    benefit: "Une marque qu'on reconnaît avant même de lire son nom.",
    startingPrice: 1090,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: true,
    isEnabled: true,
    isHighlighted: true,
    stripePriceId: "",
  },

  /* ---------------- Offres secondaires ----------------
     Hors de la section principale. Basculer `isEnabled` suffit à les
     retirer partout. BLOO CARE se propose après un projet, jamais en
     entrée de tunnel. */
  {
    id: "bloo-audit",
    index: "—",
    name: "BLOO AUDIT",
    subtitle: "Analyse de présence digitale",
    tagline: "Ce que vos clients voient vraiment.",
    description:
      "On regarde votre présence comme le fait un prospect : première impression, crédibilité, site, mobile, appels à l'action, conversion, identité, cohérence. Vous repartez avec ce qui bloque et par quoi commencer.",
    features: [
      "Première impression et crédibilité",
      "Analyse du site et de l'expérience mobile",
      "Appels à l'action et parcours de conversion",
      "Identité et cohérence de marque",
      "Priorités classées par impact",
    ],
    benefit: "Une porte d'entrée, pas un produit principal.",
    startingPrice: 149,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: false,
    isEnabled: true,
    isHighlighted: false,
    stripePriceId: "",
  },
  {
    id: "bloo-start",
    index: "—",
    name: "BLOO START",
    subtitle: "Landing page sur mesure",
    tagline: "Une seule page, mais la bonne.",
    description:
      "Une landing page sur mesure pour un projet sérieux au périmètre défini : indépendant, commerce, lancement, événement, produit. Ce n'est pas une offre low-cost illimitée.",
    features: [
      "Page unique conçue sur mesure",
      "Responsive mobile et desktop",
      "Structure orientée conversion",
      "Formulaire de contact",
      "Mise en ligne",
    ],
    benefit: "Le format juste quand un site complet serait prématuré.",
    startingPrice: 490,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: false,
    isEnabled: true,
    isHighlighted: false,
    stripePriceId: "",
  },
  {
    id: "bloo-care",
    index: "—",
    name: "BLOO CARE",
    subtitle: "Maintenance et suivi",
    tagline: "Votre site reste en vie.",
    description:
      "Hébergement, surveillance, sauvegardes et petites mains courantes. Proposé après un projet PRÉSENCE ou ONDE DE CHOC, jamais seul.",
    features: [
      "Hébergement",
      "Surveillance et disponibilité",
      "Sauvegardes",
      "Corrections techniques mineures",
      "Petites modifications",
      "Support",
    ],
    benefit: "Un site laissé sans suivi vieillit vite.",
    startingPrice: 59,
    currency: "EUR",
    billingType: "recurring",
    billingPeriod: "mois",
    isPrimary: false,
    isEnabled: true,
    isHighlighted: false,
    stripePriceId: "",
  },
];

/* ------------------------------------------------------------------ */
/*  Sélecteurs                                                        */
/* ------------------------------------------------------------------ */

/** Les cartes de la section Offres, dans l'ordre. */
export const PRIMARY_OFFERS = OFFERS.filter((o) => o.isPrimary && o.isEnabled);

/** Les offres complémentaires activées, pour un usage hors section principale. */
export const SECONDARY_OFFERS = OFFERS.filter((o) => !o.isPrimary && o.isEnabled);

export function getOffer(id: string): Offer | undefined {
  return OFFERS.find((o) => o.id === id && o.isEnabled);
}

/* ------------------------------------------------------------------ */
/*  Périmètre et engagements                                          */
/* ------------------------------------------------------------------ */

/** Ce que le prix de départ ne couvre pas : à dire, pas à cacher. */
export const QUOTE_REQUIRED = [
  "sites à nombreuses pages",
  "fonctionnalités métier",
  "réservation",
  "espace client",
  "intégrations externes",
  "e-commerce",
];

/*  Uniquement des faits vérifiables : ni témoignage, ni statistique,
    ni résultat client. BLOO démarre, et le dire vaut mieux que
    l'inventer. */
export const COMMITMENTS = [
  {
    title: "Conçu sur mesure",
    text: "Pas de gabarit racheté ni de thème habillé. Votre site est dessiné pour votre marque.",
  },
  {
    title: "2 cycles de retours",
    text: "Vous voyez, vous commentez, on corrige. Deux fois, compris dans le prix.",
  },
  {
    title: "Payable en 2 fois",
    text: "La moitié au lancement, le solde à la livraison.",
  },
  {
    title: "Périmètre annoncé",
    text: "Le prix de départ correspond à un périmètre précis. Au-delà, c'est un devis, pas une surprise.",
  },
];
