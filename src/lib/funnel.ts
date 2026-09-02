/* ------------------------------------------------------------------ */
/*  Tunnel de qualification BLOO.                                     */
/*                                                                    */
/*  Étapes, options, messages et règles de recommandation vivent ici.  */
/*  Les composants n'inventent rien : ils lisent ce fichier. La        */
/*  validation est partagée entre le navigateur et la route serveur,   */
/*  pour que les deux appliquent exactement les mêmes règles.          */
/* ------------------------------------------------------------------ */

import { getOffer } from "./offers";

/*  URL de prise de rendez-vous. Vide, l'étape finale se replie sur
    l'engagement de rappel sous 24 h ; renseignée, le calendrier est
    intégré directement dans la page de confirmation (CalComInline).

    Passée de Calendly à Cal.com : seule cette valeur et son nom de
    constante ont changé pour rester exacts. Le lien complet reste la
    source unique de vérité — CalComInline en dérive le « calLink »
    (le chemin après le domaine) plutôt que de le dupliquer en dur. */
export const CALCOM_URL = "https://cal.com/kylian-haidar-gcjpd7/30min";

/** Délai minimal de remplissage : en dessous, c'est un robot. */
export const MIN_FILL_MS = 4000;

/* ------------------------------------------------------------------ */
/*  Étape 1 — profil                                                  */
/* ------------------------------------------------------------------ */

/*  « Particulier » a été retiré : les CGV de BLOO sont strictement
    B2B et aucun médiateur de la consommation n'est désigné. Proposer
    ce choix aurait laissé entrer des contrats que les conditions ne
    couvrent pas. Tous les profils restants sont professionnels. */
export const PROFILES = [
  { id: "entreprise", label: "Entreprise" },
  { id: "commerce", label: "Commerce local" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "independant", label: "Indépendant ou freelance" },
  { id: "createur", label: "Créateur" },
  { id: "autre", label: "Autre" },
] as const;

export type ProfileId = (typeof PROFILES)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Étape 2 — besoin                                                  */
/* ------------------------------------------------------------------ */

export const NEEDS = [
  { id: "site", label: "Site internet" },
  { id: "video", label: "Contenu vidéo" },
  { id: "site-video", label: "Site + contenu" },
  { id: "unsure", label: "Je ne sais pas encore" },
] as const;

export type NeedId = (typeof NEEDS)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Étape 3 — budget                                                  */
/*                                                                    */
/*  `isLow` marque la tranche sous le plancher des projets courants.   */
/*  Elle n'interdit rien : elle oriente la recommandation et déclenche */
/*  un message d'orientation, jamais un refus.                        */
/* ------------------------------------------------------------------ */

/*  Plancher relevé : PRÉSENCE démarre à 1 090 € au tarif de lancement.
    Une tranche « 500 – 1 000 € » ne permet donc pas d'y accéder, et la
    marquer comme confortable reviendrait à laisser croire le contraire. */
export const BUDGET_FLOOR = 1000;

export const BUDGETS = [
  { id: "under-500", label: "Moins de 500 €", isLow: true },
  { id: "500-1000", label: "500 – 1 000 €", isLow: true },
  { id: "1000-2500", label: "1 000 – 2 500 €", isLow: false },
  { id: "2500-5000", label: "2 500 – 5 000 €", isLow: false },
  { id: "5000-plus", label: "5 000 € et plus", isLow: false },
  { id: "unsure", label: "Je ne sais pas encore", isLow: false },
] as const;

export type BudgetId = (typeof BUDGETS)[number]["id"];

/* ------------------------------------------------------------------ */
/*  Arrivée depuis une carte d'offre                                  */
/*                                                                    */
/*  Les clés sont les `id` de `offers.ts` : un lien `?offre=presence`  */
/*  coche « Site internet » à l'étape 2, sans rien verrouiller. Une    */
/*  valeur inconnue est ignorée et le tunnel démarre vierge.           */
/* ------------------------------------------------------------------ */

export const OFFER_TO_NEED: Record<string, NeedId> = {
  presence: "site",
  signal: "video",
  "onde-de-choc": "site-video",
  "bloo-audit": "unsure",
};

export type FunnelEntry = { offerId: string; offerName: string; need: NeedId };

/** Lit le paramètre `offre=` et renvoie l'amorce, ou null si inutilisable. */
export function resolveEntry(offerParam?: string | null): FunnelEntry | null {
  if (!offerParam) return null;
  const need = OFFER_TO_NEED[offerParam];
  const offer = getOffer(offerParam);
  if (!need || !offer) return null;
  return { offerId: offer.id, offerName: offer.name, need };
}

/* ------------------------------------------------------------------ */
/*  Recommandation interne — jamais affichée au prospect              */
/* ------------------------------------------------------------------ */

export type Recommendation = {
  /** `id` d'offre, ou null quand le besoin reste à qualifier. */
  offerId: string | null;
  /** Libellé lisible dans l'email de notification. */
  label: string;
};

const HIGH_BUDGET: Record<NeedId, Recommendation> = {
  site: { offerId: "presence", label: "PRÉSENCE" },
  video: { offerId: "signal", label: "SIGNAL" },
  "site-video": { offerId: "onde-de-choc", label: "ONDE DE CHOC" },
  unsure: { offerId: null, label: "À QUALIFIER" },
};

/*  Sous le plancher, on oriente vers ce qui tient réellement dans le
    budget. BLOO START a été retiré du catalogue : il cannibalisait
    PRÉSENCE. Restent l'audit, accessible, et le premier palier de
    SIGNAL. */
const LOW_BUDGET: Record<NeedId, Recommendation> = {
  site: { offerId: "bloo-audit", label: "BLOO AUDIT" },
  video: { offerId: "signal", label: "SIGNAL START" },
  "site-video": { offerId: "bloo-audit", label: "BLOO AUDIT" },
  unsure: { offerId: "bloo-audit", label: "BLOO AUDIT" },
};

export function recommendOffer(need: NeedId, budget: BudgetId): Recommendation {
  const isLow = BUDGETS.find((b) => b.id === budget)?.isLow ?? false;
  return isLow ? LOW_BUDGET[need] : HIGH_BUDGET[need];
}

/* ------------------------------------------------------------------ */
/*  Textes                                                            */
/* ------------------------------------------------------------------ */

export const FUNNEL_COPY = {
  eyebrow: "Parlons du projet",
  title: "Quatre questions. Pas une de plus.",
  intro:
    "De quoi on part, où vous voulez aller, et on vous rappelle. Deux minutes, montre en main.",
  steps: [
    { n: 1, question: "Vous êtes…", help: "Pour adapter ce qu'on vous propose." },
    { n: 2, question: "De quoi avez-vous besoin ?", help: "Rien n'est définitif, on en reparle." },
    { n: 3, question: "Quel budget avez-vous prévu ?", help: "Un ordre de grandeur suffit." },
    { n: 4, question: "Parlons de votre projet.", help: "On vous rappelle sous 24 heures." },
  ],
  back: "Retour",
  next: "Continuer",
  submit: "Voir les disponibilités",
  submitting: "Envoi…",
  /*  Budget serré : on répond franchement plutôt que d'écarter. Les
      trois montants cités correspondent aux offres réellement
      disponibles à ce niveau. */
  lowBudgetNotice:
    "Merci pour votre transparence. Un site sur mesure démarre au-dessus de ce budget, et vous le dire tout de suite vaut mieux que de vous faire perdre un rendez-vous. Deux portes restent ouvertes : un audit de votre présence digitale à 149 €, qui vous donne les priorités sans engagement, ou un premier pack de vidéos verticales. Dites-nous votre besoin, nous vous répondrons franchement.",
  /*  Le champ libre existe pour tout le monde ; il passe simplement au
      premier plan quand le contexte a le plus de chances de manquer. */
  descriptionLabel: "Une idée, un projet ou un problème que vous voulez résoudre ?",
  descriptionOptional: "Facultatif",
  descriptionEncouraged:
    "Quelques lignes suffisent : c'est ce qui nous permet de vous répondre utilement.",
  entryBadge: "Vous êtes parti de",
  success: {
    title: "Votre demande a bien été reçue.",
    next: "Nous avons bien reçu vos informations. Choisissez maintenant le créneau qui vous convient pour notre échange.",
    /* Affiché tant qu'aucune URL de prise de rendez-vous n'est renseignée. */
    fallback:
      "On revient vers vous sous 24 heures, par email ou par téléphone. Rien d'autre à faire de votre côté.",
    /* Titre posé au-dessus du calendrier intégré. */
    calendarTitle: "Choisissez votre créneau",
    calendarHelp:
      "Trente minutes, en visio ou par téléphone. Votre prénom et votre email sont déjà remplis.",
    calcomLoading: "Chargement des disponibilités…",
    /* Nom du cadre pour les lecteurs d'écran, posé nous-mêmes plutôt
       que de dépendre du titre par défaut du fournisseur. On ne
       touche QUE l'attribut de notre propre élément iframe, jamais le
       contenu cross-origin. */
    calcomFrameTitle: "Calendrier de réservation — Consultation BLOO",
    calcomFailed:
      "Le calendrier ne s'affiche pas pour le moment. Votre demande, elle, est bien enregistrée : on vous répond sous 24 heures. Vous pouvez aussi réserver directement.",
    calcomCta: "Ouvrir le calendrier",
    /* Après réservation. Le calendrier reste affiché en dessous : c'est
       Cal.com qui montre le récapitulatif du rendez-vous. */
    scheduledTitle: "Votre rendez-vous est confirmé.",
    scheduledNext:
      "À très bientôt. Vous recevez la confirmation et le lien de l'appel par email.",
  },
  errors: {
    firstName: "Indiquez votre prénom.",
    email: "Cette adresse email semble incomplète.",
    phone: "Ce numéro semble incomplet.",
    submit:
      "L'envoi n'a pas abouti. Réessayez dans un instant, ou écrivez-nous directement.",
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
