import { QuotesIcon } from "@phosphor-icons/react/dist/ssr";
import {
  TESTIMONIALS,
  splitIntoColumns,
  type Testimonial,
} from "@/lib/testimonials";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/ui/marquee";
import { ViewportSwitch } from "@/components/ui/viewport-switch";

/* ------------------------------------------------------------------ */
/*  Mur d'avis.                                                       */
/*                                                                    */
/*  Deux mises en scène, pas une adaptée tant bien que mal :          */
/*                                                                    */
/*  • À partir de 1280 px — quatre colonnes verticales en           */
/*    perspective. La profondeur donne l'impression d'un mur sans     */
/*    fin : on perçoit un volume d'avis, pas une liste qu'on compte.  */
/*                                                                    */
/*  • En dessous — deux pistes horizontales, à plat. Le mur 3D y      */
/*    serait contre-productif : sous 1280 px, quatre colonnes         */
/*    tombent à moins de 220 px, les métiers se tronquent et les      */
/*    citations s'étirent sur sept lignes ; sur un téléphone, elles   */
/*    deviennent carrément illisibles. Or un avis illisible ne lève   */
/*    aucune objection. La forme cède, la fonction reste.             */
/*                                                                    */
/*  Le basculement se fait en CSS pur (xl:hidden / hidden xl:block).  */
/*  Un test de largeur en JavaScript imposerait un premier rendu faux */
/*  puis un saut à l'hydratation.                                     */
/* ------------------------------------------------------------------ */

/* Dégradés du médaillon, en rotation. Trois suffisent : au-delà, la   */
/* variété se lit comme du hasard plutôt que comme une identité.       */
const ACCENTS = [
  "from-volt to-viole",
  "from-glow to-volt",
  "from-viole to-volt-deep",
];

/* Durées volontairement inégales et non multiples entre elles : les
   colonnes ne se resynchronisent jamais, le mur ne « respire » pas
   en cadence. */
const COLUMN_DURATIONS = ["48s", "66s", "54s", "74s"];
const ROW_DURATIONS = ["58s", "72s"];

function TestimonialCard({
  item,
  index,
  className = "",
}: {
  item: Testimonial;
  index: number;
  className?: string;
}) {
  return (
    <figure
      className={`rounded-card border border-white/8 bg-night-900/80 p-5 transition-colors duration-500 hover:border-glow/25 ${className}`}
    >
      <QuotesIcon
        size={18}
        weight="fill"
        aria-hidden
        className="text-volt/45"
      />

      <blockquote className="mt-3 text-[15px] leading-relaxed text-ink">
        {item.quote}
      </blockquote>

      <figcaption className="mt-5 flex items-center gap-3 border-t border-white/6 pt-4">
        {/* Monogramme plutôt que photo : aucune requête vers un service
            tiers, aucun décalage de mise en page au chargement, et un
            médaillon qui reste dans la palette de la marque. */}
        <span
          aria-hidden
          className={`grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br ${
            ACCENTS[index % ACCENTS.length]
          } text-[11px] font-bold tracking-wide text-white`}
        >
          {item.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-ink">
            {item.name}
          </span>
          <span className="block text-xs leading-snug text-ink-faint">
            {item.role} · {item.city}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const columns = splitIntoColumns(TESTIMONIALS, 4);
  const rows = splitIntoColumns(TESTIMONIALS, 2);

  return (
    <section
      id="avis"
      className="relative overflow-hidden py-24 lg:py-36"
      aria-labelledby="avis-title"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-[45vh] -translate-y-1/2 bg-gradient-to-r from-viole/6 via-volt/5 to-transparent blur-[60px] lg:blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="avis-title"
            className="font-display max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            Ils avaient vos doutes.
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            Artisans, commerçants, indépendants. Chacun est arrivé avec une
            réserve différente. Voilà ce qu&apos;ils en disent une fois le site
            en ligne.
          </p>
        </Reveal>
      </div>

      {/* Les deux mises en scène sont rendues par le serveur, puis
          celle qui ne sert pas est retirée du DOM après montage : sur
          téléphone, le mur desktop représentait à lui seul la moitié
          des cartes et les deux tiers des animations infinies, pour
          rien. Voir ViewportSwitch. */}
      <ViewportSwitch
        query="(min-width: 80rem)"
        below={
          <Reveal delay={0.12} className="xl:hidden">
            <div className="relative mt-12">
              <div className="flex flex-col gap-4">
                {rows.map((row, i) => (
                  <Marquee
                    key={i}
                    reverse={i % 2 === 1}
                    /* Deux copies suffisent : une rangée mesure près de
                   2 000 px pour un écran de 390 px, la boucle reste
                   invisible. La troisième ne faisait qu'ajouter des
                   nœuds et une animation de plus. */
                    repeat={2}
                    duration={ROW_DURATIONS[i]}
                    gap="1rem"
                    ariaLabel={`Avis clients, série ${i + 1}`}
                  >
                    {row.map((item, j) => (
                      <TestimonialCard
                        key={item.id}
                        item={item}
                        index={i * 2 + j}
                        className="w-[276px] shrink-0 sm:w-[320px]"
                      />
                    ))}
                  </Marquee>
                ))}
              </div>

              {/* Fondus latéraux : les cartes entrent et sortent du cadre au
              lieu d'être tranchées net sur le bord de l'écran. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-night-950 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-night-950 to-transparent"
              />
            </div>
          </Reveal>
        }
        atLeast={
          <Reveal delay={0.12} className="hidden xl:block">
            <div className="relative mt-16 h-[660px] overflow-hidden [perspective:1400px] 2xl:h-[700px]">
              {/* Le mur ne déborde pas latéralement : c'est un marquee
              VERTICAL, l'impression d'infini doit venir du haut et du
              bas, pas des côtés. Un débordement horizontal ne
              produirait que des mots tranchés au bord de l'écran.

              D'où le retrait (`inset-x`) qui laisse la place à la
              projection : le `rotateY` négatif pousse le bord gauche
              vers l'extérieur et ramène le droit vers l'intérieur, et
              le `translateX` en pourcentage — donc stable à toute
              largeur — rattrape ce décentrage. Aucune mise à l'échelle :
              le texte garde sa taille réelle, donc sa netteté. */}
              <div
                className="absolute inset-y-0 inset-x-[5%] flex justify-center gap-5"
                style={{
                  transform:
                    "translateX(3%) rotateX(10deg) rotateY(-11deg) rotateZ(3.5deg)",
                }}
              >
                {columns.map((column, i) => (
                  <Marquee
                    key={i}
                    vertical
                    reverse={i % 2 === 1}
                    pauseOnHover
                    repeat={3}
                    duration={COLUMN_DURATIONS[i]}
                    gap="1.25rem"
                    className="h-full min-w-0 flex-1"
                    ariaLabel={`Avis clients, colonne ${i + 1}`}
                  >
                    {column.map((item, j) => (
                      <TestimonialCard
                        key={item.id}
                        item={item}
                        index={i + j}
                        className="w-full"
                      />
                    ))}
                  </Marquee>
                ))}
              </div>

              {/* Fondus posés hors du conteneur transformé : à l'intérieur,
              ils subiraient la rotation et masqueraient de travers. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night-950 via-night-950/70 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night-950 via-night-950/70 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-night-950 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-night-950 to-transparent"
              />
            </div>
          </Reveal>
        }
      />
    </section>
  );
}
