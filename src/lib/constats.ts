/* ------------------------------------------------------------------ */
/*  Le constat — ce que le prospect se dit, pas ce qu'un client dit.  */
/*                                                                    */
/*  Ce fichier contenait auparavant des avis clients rédigés, avec    */
/*  des noms, des métiers et des villes inventés. Ils ont été         */
/*  entièrement supprimés : publier de faux avis de consommateurs est */
/*  une pratique commerciale trompeuse (art. L121-2 et L121-4, 11° du */
/*  Code de la consommation).                                         */
/*                                                                    */
/*  Ce qui les remplace n'est PAS un témoignage. Ce sont les pensées  */
/*  d'un prospect qui regarde sa propre présence en ligne : des       */
/*  questions qu'il se pose et des phrases qu'il se dit. Rien n'est   */
/*  attribué à personne, et la section l'annonce avant qu'on lise.    */
/*                                                                    */
/*  ------------------------------------------------------------------ */
/*  LOGIQUE DE COPYWRITING — à conserver en modifiant le contenu.     */
/*                                                                    */
/*  1. Première personne, toujours. Le prospect doit lire SA phrase,  */
/*     pas la description d'un problème vu de l'extérieur.            */
/*  2. Un seul irritant par carte. Deux idées dans une phrase, et     */
/*     aucune ne s'imprime.                                           */
/*  3. Court. Ces cartes défilent : au-delà de deux lignes sur un     */
/*     téléphone, personne ne finit de lire.                          */
/*  4. Aucun chiffre, aucun résultat, aucune promesse. Ni « +40 % de  */
/*     demandes », ni « en 3 semaines ». Ce sont des problèmes, pas   */
/*     des preuves.                                                   */
/*  5. Alternance voulue entre questions et affirmations : la         */
/*     question fait réfléchir, l'affirmation fait mal. Les deux      */
/*     ensemble tiennent l'attention sur toute la boucle.             */
/*                                                                    */
/*  RÈGLE À TENIR : jamais de nom, de ville, de métier, de photo ni   */
/*  de note ici. Le jour où de vrais avis existeront, ils feront      */
/*  l'objet d'une section distincte, clairement identifiée.           */
/* ------------------------------------------------------------------ */

export type Constat = {
  id: string;
  /** La pensée, telle qu'elle se formule. Rien d'autre. */
  phrase: string;
};

export const CONSTATS: Constat[] = [
  /* --- La comparaison : l'irritant le plus puissant du lot. --- */
  {
    id: "c01",
    phrase:
      "Pourquoi mon concurrent apparaît partout alors que je fais du meilleur travail ?",
  },
  { id: "c02", phrase: "On me trouve. On ne me prend pas au sérieux." },

  /* --- Le doute sur ce que le site produit réellement. --- */
  { id: "c03", phrase: "Est-ce que mon site donne vraiment envie de m'appeler ?" },
  { id: "c04", phrase: "J'ai des visiteurs. Pourquoi si peu de demandes ?" },
  { id: "c05", phrase: "Combien de clients me cherchent sans jamais me trouver ?" },

  /* --- Les défauts concrets, ceux qu'on constate soi-même. --- */
  { id: "c06", phrase: "Sur ordinateur ça passe. Sur téléphone, beaucoup moins." },
  { id: "c07", phrase: "En dix secondes, est-ce qu'on comprend ce que je propose ?" },
  { id: "c08", phrase: "Mes photos datent de l'ouverture." },

  /* --- L'écart entre la qualité du travail et son image. --- */
  { id: "c09", phrase: "Mon activité mérite mieux que ce site." },
  {
    id: "c10",
    phrase: "Est-ce que mon image en ligne est à la hauteur de mon travail ?",
  },
  { id: "c11", phrase: "Mon site, je l'envoie à un prospect ou j'évite ?" },

  /* --- Le contenu publié sans savoir ce qu'il rapporte. --- */
  { id: "c12", phrase: "Je poste régulièrement. Qu'est-ce que ça transforme, au juste ?" },

  /* --- Le prestataire précédent, et ce qu'il a laissé. --- */
  {
    id: "c13",
    phrase: "Chaque modification, c'est une facture et trois semaines d'attente.",
  },
  { id: "c14", phrase: "Je paie un abonnement sans savoir ce qu'il couvre." },
  { id: "c15", phrase: "Je n'ai même plus les accès à mon propre site." },

  /* --- La paralysie : le dernier verrou avant de décrocher. --- */
  { id: "c16", phrase: "Je sais qu'il faut communiquer. Par où commencer ?" },
];

/*  Répartition en colonnes pour le mur : tour à tour, de sorte que
    chaque colonne reste équilibrée quel que soit le nombre d'entrées. */
export function splitIntoColumns<T>(items: T[], count: number): T[][] {
  const columns: T[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => columns[i % count].push(item));
  return columns;
}
