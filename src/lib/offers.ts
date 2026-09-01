/* ------------------------------------------------------------------ */
/*  Offres BLOO — source unique de vérité.                            */
/*                                                                    */
/*  Aucun prix ne doit être écrit dans un composant : tout passe par   */
/*  ce fichier et par les formateurs ci-dessous. Les montants sont     */
/*  stockés en nombre (unité : euro) pour rester calculables, et mis   */
/*  en forme à l'affichage.                                           */
/*                                                                    */
/*  Deux montants par offre :                                         */
/*    — `publicPrice` : le tarif de référence ;                       */
/*    — `launchPrice` : le tarif de lancement, ou `null`.             */
/*  L'affichage barré et le badge dépendent de `config/lancement`,     */
/*  jamais d'un booléen écrit ici.                                    */
/*                                                                    */
/*  Aucun paiement n'est branché : le site public ne comporte ni      */
/*  bouton d'achat, ni panier, ni lien de paiement. Tout passe par le */
/*  formulaire, puis par un devis.                                    */
/* ------------------------------------------------------------------ */

import { lancementEnCours } from "@/config/lancement";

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
  /** Tarif de référence. `null` quand l'offre se chiffre sur devis. */
  publicPrice: number | null;
  /** Tarif de lancement, `null` quand l'offre n'en a pas. */
  launchPrice: number | null;
  currency: "EUR";
  billingType: BillingType;
  /** Cadence affichée pour les offres récurrentes ("mois"). */
  billingPeriod?: string;
  /** Durée minimale, formulée telle qu'elle est annoncée au client. */
  commitment?: string;
  /** BLOO CARE est indissociable de l'offre. */
  requiresCare?: boolean;
  /** Carte affichée dans la section Offres de la page d'accueil. */
  isPrimary: boolean;
  /** Interrupteur : une offre désactivée disparaît de toute la page. */
  isEnabled: boolean;
  /** Mise en avant visuelle « Le choix BLOO ». */
  isHighlighted: boolean;
  /** Paliers présentés dans la carte, avec leur volume chiffré. */
  tiers?: OfferTier[];
};

export type OfferTier = {
  id: string;
  name: string;
  /** Volume mensuel ou total, toujours chiffré. */
  volume: string;
  description: string;
  publicPrice: number;
  launchPrice: number | null;
  billingType: BillingType;
  billingPeriod?: string;
  commitment?: string;
  /** Précision de capacité, uniquement si elle est vraie. */
  note?: string;
  isEnabled: boolean;
};

/* ------------------------------------------------------------------ */
/*  Règle de paiement : moitié à la commande, solde à la livraison.    */
/*  Ne s'applique qu'aux prestations ponctuelles — un abonnement se    */
/*  prélève en entier à chaque échéance.                              */
/* ------------------------------------------------------------------ */

export const DEPOSIT_RATE = 0.5;

/** Montant réellement dû aujourd'hui, lancement compris. */
export function effectivePrice(offer: Offer): number | null {
  if (offer.launchPrice !== null && lancementEnCours()) return offer.launchPrice;
  return offer.publicPrice;
}

export function tierEffectivePrice(tier: OfferTier): number {
  if (tier.launchPrice !== null && lancementEnCours()) return tier.launchPrice;
  return tier.publicPrice;
}

/** Vrai quand le prix public doit s'afficher barré à côté du prix réel. */
export function showsStruckPrice(offer: Offer): boolean {
  return (
    offer.launchPrice !== null &&
    offer.publicPrice !== null &&
    offer.launchPrice < offer.publicPrice &&
    lancementEnCours()
  );
}

export function tierShowsStruckPrice(tier: OfferTier): boolean {
  return (
    tier.launchPrice !== null &&
    tier.launchPrice < tier.publicPrice &&
    lancementEnCours()
  );
}

export function depositAmount(offer: Offer): number | null {
  const price = effectivePrice(offer);
  if (offer.billingType === "recurring" || price === null) return null;
  return Math.round(price * DEPOSIT_RATE);
}

export function balanceAmount(offer: Offer): number | null {
  const deposit = depositAmount(offer);
  const price = effectivePrice(offer);
  return deposit === null || price === null ? null : price - deposit;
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

/** « 1 090 € », « 890 € / mois », « Sur devis ». */
export function formatOfferPrice(offer: Offer): string {
  const price = effectivePrice(offer);
  if (price === null) return "Sur devis";
  return offer.billingPeriod
    ? `${formatPrice(price)} / ${offer.billingPeriod}`
    : formatPrice(price);
}

export function formatTierPrice(tier: OfferTier): string {
  const price = tierEffectivePrice(tier);
  return tier.billingPeriod
    ? `${formatPrice(price)} / ${tier.billingPeriod}`
    : formatPrice(price);
}

/* ------------------------------------------------------------------ */
/*  Formats et mode de production de SIGNAL.                          */
/*                                                                    */
/*  Ces libellés ne sont NI des offres, NI des grilles tarifaires :    */
/*  les trois paliers ci-dessus restent les seuls. Ils tenaient        */
/*  auparavant en deux familles numérotées qui doublaient l'axe de     */
/*  lecture — on demandait au visiteur de croiser « quel format » et   */
/*  « quel volume » pour comprendre ce qu'il achetait. Un seul axe     */
/*  subsiste, le volume ; les formats redescendent en pied de carte.   */
/*                                                                    */
/*  « Témoignage » a disparu de la liste. Vendre un témoignage produit */
/*  numériquement revient à livrer un faux avis de consommateur        */
/*  (art. L121-4, 11° du Code de la consommation) : le client le       */
/*  publie, et l'infraction remonte jusqu'à nous. « Mise en scène »    */
/*  dit la même chose sans prétendre à un avis.                       */
/* ------------------------------------------------------------------ */

export const SIGNAL_FORMATS = [
  "face caméra",
  "démonstration",
  "mise en scène",
  "visuel produit",
  "carrousel",
] as const;

/*  Le règlement européen sur l'IA impose de signaler les contenus
    synthétiques réalistes. On ne s'en cache pas : c'est ce qui explique
    nos délais et l'absence de logistique. */
export const SIGNAL_PRODUCTION =
  "Production numérique : pas de tournage, pas de comédien, pas de logistique. Vous validez le concept, vous recevez les contenus.";

/* ------------------------------------------------------------------ */
/*  BLOO CARE — la maintenance, jamais appelée autrement.             */
/* ------------------------------------------------------------------ */

export const CARE = {
  id: "bloo-care",
  name: "BLOO CARE",
  subtitle: "Maintenance et suivi",
  tagline: "Un site qui reste en ligne, rapide et à jour. Sans y penser.",
  price: 69,
  currency: "EUR" as const,
  billingPeriod: "mois",
  commitment: "Engagement 12 mois, puis résiliable à tout moment avec 15 jours de préavis.",
  included: [
    "Hébergement haute performance",
    "Certificat SSL et mises à jour de sécurité",
    "Sauvegardes automatiques",
    "30 minutes de modifications par mois : textes, photos, tarifs, horaires",
    "Support par email, réponse sous 24 h ouvrées",
    "Surveillance de disponibilité",
  ],
  excludedTitle: "Ce que BLOO CARE ne couvre pas",
  excluded:
    "Nouvelle page, nouvelle fonctionnalité, refonte graphique, campagne publicitaire : ce sont des prestations à part, devisées avant exécution. Vous ne recevrez jamais une facture que vous n'avez pas validée.",
  ownershipTitle: "Le site est à vous, dès la livraison.",
  ownership:
    "Le nom de domaine est enregistré à votre nom. Le code vous est transféré sur simple demande. Si vous arrêtez BLOO CARE, nous migrons le site vers votre hébergement, une fois, gratuitement. Engagement 12 mois, puis résiliable à tout moment avec 15 jours de préavis.",
} as const;

export function formatCarePrice(): string {
  return `${formatPrice(CARE.price)} / ${CARE.billingPeriod}`;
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
      "Mise en ligne et prise en main",
      "2 cycles de modifications",
      "Le site vous appartient",
    ],
    benefit: "Le socle : sans lui, tout le reste tombe.",
    publicPrice: 1490,
    launchPrice: 1090,
    currency: "EUR",
    billingType: "one-time",
    requiresCare: true,
    isPrimary: true,
    isEnabled: true,
    isHighlighted: false,
  },
  {
    id: "signal",
    index: "02",
    name: "SIGNAL",
    /*  « UGC » a été retiré : le sigle désigne un contenu produit par de
        vrais utilisateurs. Le nôtre est produit numériquement — le terme
        était donc inexact, et il ne parlait à aucun artisan ni
        commerçant. */
    subtitle: "Créatifs publicitaires",
    tagline: "Du contenu qui arrête le pouce.",
    description:
      "Des concepts et des accroches pensés pour la publicité et les réseaux. Vidéo ou image, format vertical, prêt à publier.",
    /*  Vide volontairement : les paliers ci-dessous tiennent lieu de
        contenu de carte, et une puce sans quantité chiffrée n'apprend
        rien. Voir TierList dans Offers.tsx. */
    features: [],
    benefit: "Sans signal, même la meilleure marque reste muette.",
    /*  Le prix affiché sur la carte est celui du premier palier : les
        trois paliers ci-dessous sont montrés en entier, chacun avec son
        volume et son mode de facturation. */
    publicPrice: 690,
    launchPrice: 490,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: true,
    isEnabled: true,
    isHighlighted: false,
    tiers: [
      {
        id: "signal-start",
        name: "SIGNAL START — 4 créatifs",
        volume: "4 créatifs",
        description: "Pour tester un angle et voir ce que ça donne.",
        publicPrice: 690,
        launchPrice: 490,
        billingType: "one-time",
        isEnabled: true,
      },
      {
        id: "signal-flow",
        name: "SIGNAL FLOW — 8 créatifs par mois",
        volume: "8 créatifs par mois",
        description: "Le rythme de croisière : de quoi exister en continu.",
        publicPrice: 890,
        launchPrice: null,
        billingType: "recurring",
        billingPeriod: "mois",
        commitment: "3 mois minimum",
        isEnabled: true,
      },
      {
        id: "signal-domination",
        name: "SIGNAL DOMINATION — 20 créatifs par mois",
        volume: "20 créatifs par mois",
        description: "Production régulière et pilotage éditorial, pour occuper le terrain.",
        publicPrice: 1890,
        launchPrice: null,
        billingType: "recurring",
        billingPeriod: "mois",
        commitment: "3 mois minimum",
        /*  Formulé comme un fait de capacité, pas comme une rareté
            commerciale : la production est assurée par une personne. */
        note: "Places limitées : la production est assurée par une seule personne.",
        isEnabled: true,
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
      "SIGNAL START : 4 créatifs publicitaires",
      "Direction artistique unique sur les deux",
      "Message et ton alignés partout",
      "Parcours de conversion cohérent du contenu au site",
      "Le site vous appartient",
    ],
    benefit: "Une marque qu'on reconnaît avant même de lire son nom.",
    /*  2 180 € = 1 490 (PRÉSENCE) + 690 (SIGNAL START) aux tarifs
        publics. L'écart affiché est calculé, jamais écrit à la main :
        voir `ondeDeChocEconomie()`. */
    publicPrice: 2180,
    launchPrice: 1390,
    currency: "EUR",
    billingType: "one-time",
    requiresCare: true,
    isPrimary: true,
    isEnabled: true,
    isHighlighted: true,
  },

  /* ---------------- Offre secondaire ----------------
     BLOO AUDIT n'est pas une porte d'entrée : il n'apparaît ni dans les
     cartes principales, ni dans le tunnel. Il se mentionne sous les
     offres et dans la FAQ. */
  {
    id: "bloo-audit",
    index: "—",
    name: "BLOO AUDIT",
    subtitle: "Analyse de présence digitale",
    tagline: "Ce que vos clients voient vraiment.",
    description:
      "On regarde votre présence comme le fait un prospect : première impression, crédibilité, site, mobile, appels à l'action, conversion, identité, cohérence. Restitution écrite avec ce qui bloque et par quoi commencer.",
    features: [
      "Première impression et crédibilité",
      "Analyse du site et de l'expérience mobile",
      "Appels à l'action et parcours de conversion",
      "Identité et cohérence de marque",
      "Restitution écrite, priorités classées par impact",
    ],
    benefit: "Un état des lieux, pas un produit principal.",
    publicPrice: 149,
    launchPrice: null,
    currency: "EUR",
    billingType: "one-time",
    isPrimary: false,
    isEnabled: true,
    isHighlighted: false,
  },
];

/* ------------------------------------------------------------------ */
/*  Sélecteurs                                                        */
/* ------------------------------------------------------------------ */

/** Les cartes de la section Offres, dans l'ordre. */
export const PRIMARY_OFFERS = OFFERS.filter((o) => o.isPrimary && o.isEnabled);

/** Les offres complémentaires activées, hors section principale. */
export const SECONDARY_OFFERS = OFFERS.filter((o) => !o.isPrimary && o.isEnabled);

export function getOffer(id: string): Offer | undefined {
  return OFFERS.find((o) => o.id === id && o.isEnabled);
}

/** Écart entre le prix public d'ONDE DE CHOC et son tarif de lancement. */
export function ondeDeChocEconomie(): number | null {
  const o = getOffer("onde-de-choc");
  if (!o || o.publicPrice === null || o.launchPrice === null) return null;
  return o.publicPrice - o.launchPrice;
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
    title: "Pas de thème générique",
    text: "Ni WordPress préfabriqué, ni template acheté. Un système de composants maison, adapté à votre marque, votre contenu et vos clients.",
  },
  {
    title: "Délai annoncé",
    text: "En ligne en 10 jours ouvrés à compter de la réception de vos éléments.",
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
    title: "Vous restez propriétaire",
    text: "Site, nom de domaine, contenus. Tout est à vous, dès la livraison.",
  },
  {
    title: "Périmètre annoncé",
    text: "Le prix affiché correspond à un périmètre précis. Au-delà, c'est un devis, pas une surprise.",
  },
];

/* ------------------------------------------------------------------ */
/*  Parcours commercial — aucun paiement en ligne.                    */
/* ------------------------------------------------------------------ */

export const PARCOURS = [
  { step: "01", label: "Formulaire", text: "Quatre questions, deux minutes." },
  { step: "02", label: "Appel de cadrage", text: "On regarde ensemble ce dont vous avez besoin." },
  { step: "03", label: "Proposition et devis", text: "Périmètre, prix et délai, écrits noir sur blanc." },
  { step: "04", label: "Acompte 50 %", text: "Par virement, à la signature du devis." },
  { step: "05", label: "Production", text: "Deux cycles de retours compris." },
  { step: "06", label: "Livraison", text: "Mise en ligne et prise en main." },
];
