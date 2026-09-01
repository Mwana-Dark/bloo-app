import { CARE, formatCarePrice } from "@/lib/offers";
import { dateFinLisible, lancementEnCours } from "@/config/lancement";
import { Reveal } from "@/components/motion/Reveal";

/* ------------------------------------------------------------------ */
/*  FAQ.                                                              */
/*                                                                    */
/*  Dix questions, deux lignes de réponse. Ce sont les objections     */
/*  réelles : propriété du site, du domaine, sortie de la             */
/*  maintenance, contenu des 30 minutes. Autant y répondre avant      */
/*  l'appel qu'après la facture.                                      */
/*                                                                    */
/*  Les réponses sont AUSSI publiées en JSON-LD `FAQPage`, construit  */
/*  à partir du même tableau : le texte balisé ne peut pas diverger   */
/*  du texte affiché, ce que Google sanctionne.                       */
/*                                                                    */
/*  Aucune promesse de résultat : ni position Google, ni volume       */
/*  d'appels, ni chiffre d'affaires.                                  */
/* ------------------------------------------------------------------ */

type QR = { q: string; r: string };

function questions(): QR[] {
  return [
    {
      q: "Combien de temps pour mettre mon site en ligne ?",
      r: "Dix jours ouvrés, à compter du moment où j'ai reçu vos éléments. Le compteur démarre à la réception, pas à la signature.",
    },
    {
      q: "Qu'est-ce que je dois me procurer avant de commencer ?",
      r: "Vos textes ou vos idées, votre logo, vos photos, vos informations pratiques et les accès nécessaires. Je vous envoie une liste précise au démarrage.",
    },
    {
      q: "Et si je n'ai ni photos ni textes ?",
      r: "J'écris les textes à partir d'un échange avec vous. Pour les photos et les vidéos, la production est possible et fait l'objet d'un devis à part.",
    },
    {
      q: "Le site m'appartient-il vraiment ?",
      r: "Oui, dès la livraison et le paiement intégral. Le code vous est transféré sur simple demande, sans frais ni condition.",
    },
    {
      q: "À qui appartient le nom de domaine ?",
      r: "À vous. Il est enregistré à votre nom, avec vos coordonnées comme titulaire, même si je m'occupe de la démarche.",
    },
    {
      q: `Que se passe-t-il si j'arrête ${CARE.name} ?`,
      r: "Je migre le site vers l'hébergement de votre choix, une fois, gratuitement. Engagement de 12 mois, puis résiliable à tout moment avec 15 jours de préavis.",
    },
    {
      q: "Qu'est-ce qui est inclus dans les 30 minutes mensuelles ?",
      r: "Les mains courantes : textes, photos, tarifs, horaires, coordonnées. Une nouvelle page ou une nouvelle fonctionnalité est une prestation à part, devisée avant exécution.",
    },
    {
      q: "Pourquoi un tarif de lancement ?",
      r: lancementEnCours()
        ? `Parce que BLOO démarre et que je constitue mes premières références. Ces tarifs courent jusqu'au ${dateFinLisible()}, ensuite ce sont les prix publics.`
        : "Les tarifs de lancement ont pris fin. Les prix affichés sont les prix publics.",
    },
    {
      q: "Comment se passe le paiement ?",
      r: "Rien ne se paie sur le site. Après le devis signé, 50 % d'acompte par virement, le solde à la livraison.",
    },
    {
      q: "Vous travaillez sur quelle zone ?",
      r: "Istres et les Bouches-du-Rhône pour tout ce qui demande de se déplacer, notamment les tournages. Le reste se fait à distance, partout en France.",
    },
  ];
}

export function Faq() {
  const items = questions();

  /*  Même source que l'affichage : le balisage ne peut pas mentir sur
      ce que la page montre réellement. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, r }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: r },
    })),
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-24 lg:py-32"
      aria-labelledby="faq-title"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[35vh] w-[60vw] -translate-x-1/2 rounded-full bg-volt/6 blur-[60px] lg:blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-glow">
            Questions fréquentes
          </p>
          <h2
            id="faq-title"
            className="font-display mt-4 max-w-[18ch] text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl"
          >
            Ce qu&apos;on nous demande avant de signer.
          </h2>
        </Reveal>

        <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(i, 5) * 0.05}>
              <div>
                <dt className="text-base font-semibold text-ink">{item.q}</dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed text-ink-dim">
                  {item.r}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        {/* Le prix de BLOO CARE apparaît dans deux réponses : le rappeler
            ici évite au lecteur de remonter la page. */}
        <Reveal delay={0.2}>
          <p className="mt-12 border-t border-white/8 pt-8 text-sm text-ink-faint">
            {CARE.name} : {formatCarePrice()}. Une question qui n&apos;est pas
            là ? Posez-la dans le formulaire, la réponse arrive sous 24 heures.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
