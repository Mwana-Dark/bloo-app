/* ------------------------------------------------------------------ */
/*  Tunnel de qualification BLOO.                                     */
/*                                                                    */
/*  Étapes, options, messages et règles de recommandation vivent ici.  */
/*  Les composants n'inventent rien : ils lisent ce fichier. La        */
/*  validation est partagée entre le navigateur et la route serveur,   */
/*  pour que les deux appliquent exactement les mêmes règles.          */
/* ------------------------------------------------------------------ */

import { ENTRY_OFFERS } from "./offers";

/*  URL de prise de rendez-vous (Cal.com). Le calendrier n'est chargé
    qu'avec l'accord du visiteur (cookies tiers), voir CalComInline. */
export const CALCOM_URL = "https://cal.com/kylian-haidar-gcjpd7/30min";

/** Délai minimal de remplissage : en dessous, c'est un robot. */
export const MIN_FILL_MS = 4000;

/* ------------------------------------------------------------------ */
/*  Étape 1 — profil (strictement professionnel : CGV B2B)            */
/* ------------------------------------------------------------------ */

export const PROFILES = [
  { id: "ecommerce", label: "Marque e-commerce" },
  { id: "agence", label: "Agence ou media buyer" },
  { id: "entreprise", label: "Entreprise ou commerce" },
  { id: "independant", label: "Indépendant ou créateur" },
  { id: "autre", label: "Autre" },
] as const;

export type ProfileId = (typeof PROFILES)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Étape 2 — besoin                                                  */
/* ------------------------------------------------------------------ */

export const NEEDS = [
  { id: "pub-test", label: "Une première pub pour tester (Pub test)" },
  { id: "abonnement", label: "Des pubs chaque mois (Croissance ou Studio)" },
  { id: "agence", label: "Revendre vos pubs en marque blanche" },
  { id: "site", label: "Une page de vente ou un site internet" },
  { id: "unsure", label: "Je ne sais pas encore" },
] as const;

export type NeedId = (typeof NEEDS)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Étape 3 — budget mensuel consacré aux créations                   */
/* ------------------------------------------------------------------ */

export const BUDGETS = [
  { id: "under-290", label: "Moins de 290 €", isLow: true },
  { id: "290-700", label: "290 – 700 €", isLow: false },
  { id: "700-1300", label: "700 – 1 300 €", isLow: false },
  { id: "1300-plus", label: "Plus de 1 300 €", isLow: false },
  { id: "unsure", label: "Je ne sais pas encore", isLow: false },
] as const;

export type BudgetId = (typeof BUDGETS)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Arrivée depuis un bouton d'offre (`?offre=`)                       */
/* ------------------------------------------------------------------ */

export const OFFER_TO_NEED: Record<string, NeedId> = {
  "pub-test": "pub-test",
  croissance: "abonnement",
  studio: "abonnement",
  agences: "agence",
  site: "site",
};

export type FunnelEntry = { offerId: string; offerName: string; need: NeedId };

/** Lit le paramètre `offre=` et renvoie l'amorce, ou null si inutilisable. */
export function resolveEntry(offerParam?: string | null): FunnelEntry | null {
  if (!offerParam) return null;
  const need = OFFER_TO_NEED[offerParam];
  const name = ENTRY_OFFERS[offerParam];
  if (!need || !name) return null;
  return { offerId: offerParam, offerName: name, need };
}

/** Provenance reconnue (sinon « direct ») : un paramètre forgé ne pollue rien. */
export function isKnownSource(v: string): boolean {
  return Object.prototype.hasOwnProperty.call(ENTRY_OFFERS, v);
}

/* ------------------------------------------------------------------ */
/*  Recommandation interne — jamais affichée au prospect              */
/* ------------------------------------------------------------------ */

export type Recommendation = { offerId: string | null; label: string };

export function recommendOffer(need: NeedId, budget: BudgetId): Recommendation {
  switch (need) {
    case "pub-test":
      return { offerId: "pub-test", label: "PUB TEST" };
    case "abonnement":
      return budget === "1300-plus"
        ? { offerId: "studio", label: "STUDIO" }
        : { offerId: "croissance", label: "CROISSANCE" };
    case "agence":
      return { offerId: "agences", label: "MARQUE BLANCHE (−25 %)" };
    case "site":
      return { offerId: "site", label: "SITE / PAGE (devis)" };
    default:
      return { offerId: "pub-test", label: "À QUALIFIER (Pub test ?)" };
  }
}

/* ------------------------------------------------------------------ */
/*  Textes                                                            */
/* ------------------------------------------------------------------ */

export const FUNNEL_COPY = {
  eyebrow: "Votre première pub",
  title: "Quatre questions. Puis on s'occupe de tout.",
  intro:
    "Dites-nous qui vous êtes et ce que vous vendez. On revient vers vous sous 24 h ouvrées avec une proposition claire et son prix.",
  steps: [
    { n: 1, question: "Vous êtes…", help: "Nos offres sont réservées aux professionnels." },
    { n: 2, question: "De quoi avez-vous besoin ?", help: "Rien n'est définitif, on en reparle." },
    { n: 3, question: "Quel budget par mois pour vos créations ?", help: "Hors budget de diffusion. Un ordre de grandeur suffit." },
    { n: 4, question: "Où peut-on vous répondre ?", help: "Réponse sous 24 h ouvrées, par e-mail." },
  ],
  back: "Retour",
  next: "Continuer",
  submit: "Envoyer ma demande",
  submitting: "Envoi…",
  lowBudgetNotice:
    "Merci pour votre franchise. Notre plus petite offre, la Pub test, est à 290 € (1 vidéo, 3 accroches, 2 images). Si c'est juste au-dessus de votre budget, dites-le dans le message : on vous répondra honnêtement sur ce qui est possible.",
  descriptionLabel: "Votre produit, en une phrase (et le lien de votre site)",
  descriptionOptional: "Facultatif, mais ça nous aide beaucoup",
  descriptionEncouraged:
    "Quelques lignes suffisent : ce que vous vendez, à qui, et où vous diffusez.",
  consentLabel:
    "J'accepte que BLOO utilise ces informations pour répondre à ma demande.",
  consentHelp: "Rien d'autre. Détails dans la politique de confidentialité.",
  entryBadge: "Vous avez choisi",
  success: {
    title: "Demande reçue. On s'en occupe.",
    next: "Vous recevez une réponse sous 24 h ouvrées. Si vous préférez en parler de vive voix, choisissez un créneau ci-dessous.",
    fallback:
      "On revient vers vous sous 24 h ouvrées, par e-mail. Rien d'autre à faire de votre côté.",
    calendarTitle: "Envie d'en parler ? Choisissez un créneau",
    calendarHelp:
      "30 minutes, en visio ou par téléphone. Votre prénom et votre e-mail sont déjà remplis.",
    calcomLoading: "Chargement des disponibilités…",
    calcomFrameTitle: "Calendrier de réservation — BLOO",
    calcomFailed:
      "Le calendrier ne s'affiche pas pour le moment. Votre demande est bien enregistrée : on vous répond sous 24 h ouvrées. Vous pouvez aussi réserver directement.",
    calcomCta: "Ouvrir le calendrier",
    scheduledTitle: "Votre rendez-vous est confirmé.",
    scheduledNext:
      "À très vite. La confirmation et le lien de l'appel arrivent par e-mail.",
  },
  errors: {
    firstName: "Indiquez votre prénom.",
    emailEmpty: "Indiquez votre e-mail.",
    email: "Cette adresse e-mail semble incomplète.",
    phone: "Ce numéro semble incomplet.",
    consent: "Cochez cette case pour que l'on puisse vous répondre.",
    submit:
      "L'envoi n'a pas abouti. Réessayez dans un instant, ou écrivez-nous directement :",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Le lead                                                           */
/* ------------------------------------------------------------------ */

export type Lead = {
  firstName: string;
  email: string;
  phone: string;
  profile: ProfileId;
  need: NeedId;
  budget: BudgetId;
  projectDescription: string;
  /** Offre d'origine du clic, ou "direct" si le tunnel a été ouvert seul. */
  source: string;
  createdAt: string;
  offerRecommendation: string;
};

/* ------------------------------------------------------------------ */
/*  Validation — mêmes règles des deux côtés                          */
/* ------------------------------------------------------------------ */

/*  Volontairement permissif : le but est d'écarter les saisies
    manifestement fausses, pas de refuser un numéro valide écrit
    autrement. Espaces, points, tirets et +33 sont acceptés. */
const PHONE_CHARS = /^[+\d\s.()-]{6,}$/;

export function isValidEmail(value: string): boolean {
  const v = value.trim();
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);
}

export function isValidPhone(value: string): boolean {
  const v = value.trim();
  if (!PHONE_CHARS.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export function isValidFirstName(value: string): boolean {
  const v = value.trim();
  return v.length >= 2 && v.length <= 60;
}

/** Le téléphone est facultatif : vide, ou un numéro plausible. */
export function isValidOptionalPhone(value: string): boolean {
  return value.trim() === "" || isValidPhone(value);
}

export const MAX_DESCRIPTION = 2000;

export function isProfileId(v: unknown): v is ProfileId {
  return PROFILES.some((p) => p.id === v);
}
export function isNeedId(v: unknown): v is NeedId {
  return NEEDS.some((n) => n.id === v);
}
export function isBudgetId(v: unknown): v is BudgetId {
  return BUDGETS.some((b) => b.id === v);
}

export function labelOf(
  list: readonly { id: string; label: string }[],
  id: string,
): string {
  return list.find((i) => i.id === id)?.label ?? id;
}
