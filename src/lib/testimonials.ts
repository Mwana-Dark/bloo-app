/* ------------------------------------------------------------------ */
/*  Avis clients — mur de témoignages.                                */
/*                                                                    */
/*  ⚠️  CONTENU DE PLACEMENT À REMPLACER AVANT MISE EN LIGNE.          */
/*  Ces témoignages sont rédigés, pas recueillis. En France, publier  */
/*  de faux avis de consommateurs est une pratique commerciale        */
/*  trompeuse (art. L121-2 et L121-4, 11° du Code de la               */
/*  consommation). Remplacer chaque entrée par un avis réellement     */
/*  obtenu, ou retirer la section, avant de passer en production.     */
/*                                                                    */
/*  ------------------------------------------------------------------ */
/*  LOGIQUE ÉDITORIALE — à conserver en remplaçant le contenu.        */
/*                                                                    */
/*  Chaque avis désamorce UNE objection précise, et une seule. Mis    */
/*  bout à bout, ils couvrent la totalité des freins d'un prospect,   */
/*  particulier comme commerce local. L'ordre du tableau n'est pas    */
/*  l'ordre d'affichage : les avis sont redistribués en colonnes,     */
/*  donc chaque objection doit tenir seule.                           */
/*                                                                    */
/*  Trois règles qui font la crédibilité :                            */
/*  1. Court. Un avis long se lit comme un texte d'agence.            */
/*  2. Aucun chiffre inventé (« +240 % de conversions »). Un ordre de */
/*     grandeur vécu (« trois semaines ») passe ; une statistique     */
/*     fabriquée est à la fois invérifiable et juridiquement risquée. */
/*  3. On garde la trace du doute initial. « J'ai hésité », « je      */
/*     pensais que » : le prospect doit se reconnaître AVANT de lire  */
/*     le soulagement.                                                */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  id: string;
  /* L'avis. Deux phrases maximum. */
  quote: string;
  name: string;
  /* Métier + ville : ancre le témoignage dans le réel et parle au
     prospect local, qui cherche quelqu'un « comme lui ». */
  role: string;
  city: string;
  /* Monogramme du médaillon. Explicite plutôt que déduit du nom :
     les noms composés et les particules cassent toute heuristique. */
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  /* Objection n°1 — « Un site, oui, mais est-ce que ça ramène
     vraiment des clients ? » C'est LE doute central : on le traite
     en premier et sans détour. */
  {
    id: "t-01",
    quote:
      "Mon ancien site était joli et ne sonnait jamais. Aujourd'hui je reçois des demandes de devis toutes les semaines.",
    name: "Karim B.",
    role: "Menuisier",
    city: "Villeurbanne",
    initials: "KB",
  },

  /* Objection n°2 — le prix. On ne défend pas le tarif, on le
     replace en face de ce qu'il a rapporté. */
  {
    id: "t-02",
    quote:
      "J'ai hésité deux mois sur le budget. Il a été remboursé par les trois premiers chantiers signés via le site.",
    name: "Sandrine M.",
    role: "Rénovation intérieure",
    city: "Nantes",
    initials: "SM",
  },

  /* Objection n°3 — les délais, nourrie par une mauvaise expérience
     antérieure très fréquente chez les indépendants. */
  {
    id: "t-03",
    quote:
      "Devis le lundi, site en ligne trois semaines plus tard. Je m'attendais à y passer six mois comme la fois d'avant.",
    name: "Thomas L.",
    role: "Coach sportif",
    city: "Bordeaux",
    initials: "TL",
  },

  /* Objection n°4 — « je n'y connais rien en informatique ».
     Peur d'être noyé sous le jargon, donc d'être mené en bateau. */
  {
    id: "t-04",
    quote:
      "Je suis nul en informatique, je le dis franchement. On ne m'a jamais parlé technique, seulement clients.",
    name: "Michel D.",
    role: "Garage automobile",
    city: "Le Mans",
    initials: "MD",
  },

  /* Objection n°5 — le mobile. Le prospect lit souvent la page
     depuis son propre téléphone : l'avis résonne immédiatement. */
  {
    id: "t-05",
    quote:
      "La quasi-totalité de mes clientes me trouvent depuis leur téléphone. C'est le premier site que j'ai qui est vraiment fait pour ça.",
    name: "Leïla F.",
    role: "Institut de beauté",
    city: "Montpellier",
    initials: "LF",
  },

  /* Objection n°6 — « la vidéo, c'est pour les grandes marques ».
     Frein n°1 sur l'offre contenu auprès des commerces. */
  {
    id: "t-06",
    quote:
      "Je croyais que les vidéos courtes, c'était réservé aux grosses marques. Trois publications plus tard, on me reconnaît en salle.",
    name: "Anthony R.",
    role: "Restaurant",
    city: "Lille",
    initials: "AR",
  },

  /* Objection n°7 — l'abandon après livraison. Peur très concrète :
     le prestataire encaisse puis disparaît. */
  {
    id: "t-07",
    quote:
      "Le vrai test, c'est après la mise en ligne. J'écris, on me répond dans la journée. Ça paraît normal, c'est rare.",
    name: "Céline P.",
    role: "Ostéopathe",
    city: "Rennes",
    initials: "CP",
  },

  /* Objection n°8 — la dépendance. Peur d'être facturé à chaque
     virgule modifiée. */
  {
    id: "t-08",
    quote:
      "Je change mes tarifs et mes photos moi-même en cinq minutes. Aucune facture pour déplacer une virgule.",
    name: "Rachid T.",
    role: "Auto-école",
    city: "Toulouse",
    initials: "RT",
  },

  /* Objection n°9 — « mon secteur n'a rien de vendeur ». Frein
     silencieux du B2B et de l'artisanat peu photogénique. */
  {
    id: "t-09",
    quote:
      "On vend des pièces détachées, rien de glamour. Ils en ont sorti un site qu'on me complimente en rendez-vous.",
    name: "Jean-Marc V.",
    role: "Négoce industriel",
    city: "Saint-Étienne",
    initials: "JV",
  },

  /* Objection n°10 — « je ne sais pas ce que je veux ». Le prospect
     craint qu'on lui renvoie la responsabilité créative. */
  {
    id: "t-10",
    quote:
      "J'arrivais avec des idées dans tous les sens. Ils ont trié, gardé ce qui servait, et assumé de me dire non.",
    name: "Élodie C.",
    role: "Créatrice de bijoux",
    city: "Annecy",
    initials: "EC",
  },

  /* Objection n°11 — le sérieux d'une petite structure face à une
     grosse agence. On répond par la tenue des engagements. */
  {
    id: "t-11",
    quote:
      "Rendez-vous tenus, délais tenus, prix tenu. J'ai travaillé avec de grosses agences, ce n'était pas le cas.",
    name: "Vincent A.",
    role: "Agence immobilière",
    city: "Aix-en-Provence",
    initials: "VA",
  },

  /* Objection n°12 — la crédibilité perçue. Bénéfice moins évident
     que les demandes entrantes, mais décisif sur les gros paniers. */
  {
    id: "t-12",
    quote:
      "Les clients me prennent au sérieux avant même qu'on se soit parlé. Le site fait une partie du travail à ma place.",
    name: "Nora S.",
    role: "Consultante RH",
    city: "Strasbourg",
    initials: "NS",
  },

  /* Objection n°13 — « je démarre seul, ce n'est pas pour moi ».
     Adresse le particulier et le tout jeune indépendant. */
  {
    id: "t-13",
    quote:
      "Je me lançais seule, sans clients et sans budget publicité. Le site a été mon premier vrai commercial.",
    name: "Julie R.",
    role: "Photographe indépendante",
    city: "Tours",
    initials: "JR",
  },
];

/* Répartit les avis en `count` colonnes, en distribuant un par un
   plutôt qu'en tranches. Chaque colonne porte ainsi des témoignages
   différents : un mur d'avis se lit comme une accumulation de voix,
   pas comme la même liste jouée quatre fois. Le tour par tour garantit
   aussi des colonnes de longueur quasi égale, donc des vitesses
   perçues cohérentes d'une colonne à l'autre. */
export function splitIntoColumns(
  items: Testimonial[],
  count: number,
): Testimonial[][] {
  const columns: Testimonial[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => columns[i % count].push(item));
  return columns;
}
