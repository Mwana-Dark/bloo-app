/* ------------------------------------------------------------------ */
/*  Identité légale et coordonnées de BLOO.                           */
/*  Le contenu commercial (offres, exemples, FAQ) vit dans offers.ts.  */
/* ------------------------------------------------------------------ */

/* ==================================================================
   ⚠️  LE SITE N'EST PAS ENCORE PUBLIABLE EN L'ÉTAT.

   Identité vérifiée le 2 novembre 2026 sur le registre public
   (recherche-entreprises.api.gouv.fr) et sur la synthèse INPI du
   Guichet unique fournie par l'exploitant :
     Kylian HAIDAR, entrepreneur individuel (EI), SIREN 980 292 510,
     établissement principal SIRET 980 292 510 00024 (Istres), actif
     depuis le 01/09/2026, immatriculé au RNE le 10/09/2026,
     code APE 62.01Z, franchise en base de TVA.
   Le SIREN est celui de l'ancienne structure, réactivée avec un
   nouvel établissement : le premier établissement (code 47.91A) est
   fermé, le registre n'affiche plus que le nouveau.

   Restent des MARQUEURS entre crochets (MARQUEUR.*), à confirmer par
   l'exploitant (données qu'on ne peut pas déduire) :
     [ADRESSE_EDITEUR]   adresse professionnelle publiable
     [MOBILE]            ligne professionnelle, format E.164
     [DATE_MISE_EN_LIGNE]  date de publication des CGV

   Tant qu'un seul marqueur subsiste, les mentions légales et les CGV
   sont incomplètes et le site ne doit pas être mis en ligne.
   ================================================================== */

/** Rend un marqueur visible et greppable. Jamais une valeur inventée. */
export const MARQUEUR = {
  adresse: "[ADRESSE_EDITEUR]",
  mobile: "[MOBILE]",
  dateMiseEnLigne: "[DATE_MISE_EN_LIGNE]",
} as const;

export const CONTACT_EMAIL = "contact@getbloo.fr";
export const SITE_URL = "https://getbloo.fr";
export const LEGAL = {
  brand: "BLOO",
  /*  Nom de l'exploitant suivi de « EI » : mention obligatoire d'un
      entrepreneur individuel sur ses documents et son site
      (loi du 14 février 2022). */
  exploitant: "Kylian HAIDAR",
  status: "Entrepreneur individuel (EI), micro-entreprise",
  /*  Voir l'avertissement en tête de fichier. */
  siren: "980 292 510",
  siret: "980 292 510 00024",
  immatriculation: "10 septembre 2026 (Registre national des entreprises)",
  ape: "62.01Z (programmation informatique)",
  /*  Provisoire (23/12/2026) : commune seule, vraie mais incomplète.
      La loi demande l'adresse complète de l'établissement ; elle est
      aussi le domicile de l'exploitant, qui doit donner son accord écrit. */
  adresse: "Istres (Bouches-du-Rhône), France",
  directeurPublication: "Kylian HAIDAR",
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
