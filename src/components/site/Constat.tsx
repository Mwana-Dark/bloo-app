import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { CONSTATS, splitIntoColumns, type Constat as ConstatItem } from "@/lib/constats";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/ui/marquee";
import { ViewportSwitch } from "@/components/ui/viewport-switch";

/* ------------------------------------------------------------------ */
/*  Le constat.                                                       */
/*                                                                    */
/*  Cette section occupait la place d'un mur d'avis clients. Les avis */
/*  étaient rédigés, pas recueillis : ils ont été supprimés. Le mur   */
/*  reste — même mise en scène, mêmes animations — mais il ne porte   */
/*  plus que des phrases entendues au téléphone, sans nom, sans ville */
/*  et sans médaillon. Le chapô le dit au lecteur avant qu'il lise.   */
/*                                                                    */
/*  Deux mises en scène, pas une adaptée tant bien que mal :          */
/*                                                                    */
/*  • À partir de 1280 px — quatre colonnes verticales en             */
/*    perspective. La profondeur donne l'impression d'un mur sans     */
/*    fin : on perçoit un volume, pas une liste qu'on compte.         */
/*                                                                    */
/*  • En dessous — deux pistes horizontales, à plat. Le mur 3D y      */
/*    serait contre-productif : sous 1280 px, quatre colonnes         */
/*    tombent à moins de 220 px et les phrases s'étirent.             */
/* ------------------------------------------------------------------ */

/* Durées volontairement inégales et non multiples entre elles : les
   colonnes ne se resynchronisent jamais, le mur ne « respire » pas
   en cadence. */
const COLUMN_DURATIONS = ["48s", "66s", "54s", "74s"];
const ROW_DURATIONS = ["58s", "72s"];

function ConstatCard({
  item,
  className = "",
}: {
  item: ConstatItem;
  className?: string;
}) {
  return (
    <figure
      className={`rounded-card border border-white/8 bg-night-900/80 p-5 transition-colors duration-500 hover:border-glow/25 ${className}`}
    >
      {/*  Le filet volt, motif déjà employé par les engagements et le
          parcours, remplace l'ancienne icône de citation : un guillemet
          désignerait un locuteur, or il n'y en a aucun. Même carte,
          même densité, plus aucun signal d'attribution. */}
      <span aria-hidden className="block h-px w-8 bg-volt" />
      {/*  La pensée seule, sans guillemets ni signature : ce n'est le
          propos de personne, et rien ne doit laisser croire l'inverse.
          `<p>` et non `<blockquote>`, qui désigne une citation. */}
      <p className="mt-4 text-[15px] leading-relaxed text-ink">{item.phrase}</p>
    </figure>
  );
}

export function Constat() {
  const columns = splitIntoColumns(CONSTATS, 4);
  const rows = splitIntoColumns(CONSTATS, 2);

  return (
    <section
      id="constat"
      className="relative overflow-hidden py-24 lg:py-36"
      aria-labelledby="constat-title"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-[45vh] -translate-y-1/2 bg-gradient-to-r from-viole/6 via-volt/5 to-transparent blur-[60px] lg:blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="constat-title"
            className="font-display max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            Vous vous reconnaissez ?
          </h2>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            Ce ne sont pas des avis clients : BLOO démarre, et on préfère le
            dire. Ce sont les questions que se posent les commerçants, les
            artisans et les indépendants quand ils regardent leur propre
            présence en ligne.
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
                       invisible. */
                    repeat={2}
                    duration={ROW_DURATIONS[i]}
                    gap="1rem"
                    ariaLabel={`Situations fréquentes, série ${i + 1}`}
                  >
                    {row.map((item) => (
                      <ConstatCard
                        key={item.id}
                        item={item}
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

                  La rotation sur Y projette le bloc vers la gauche : les
                  colonnes de droite reculent, celles de gauche avancent,
                  et l'ensemble se décale visuellement de ce côté. D'où
                  le `translateX` en pourcentage — donc stable à toute
                  largeur — qui rattrape ce décentrage. Aucune mise à
                  l'échelle : le texte garde sa taille réelle, donc sa
                  netteté. */}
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
                    ariaLabel={`Situations fréquentes, colonne ${i + 1}`}
                  >
                    {column.map((item) => (
                      <ConstatCard key={item.id} item={item} className="w-full" />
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

      {/* Le mur ne conclut rien : c'est cette ligne qui transforme la
          reconnaissance en premier pas. */}
      <div className="relative mx-auto mt-12 max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal delay={0.18}>
          <div className="flex flex-col items-start gap-6 border-t border-white/8 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[54ch] text-base leading-relaxed text-ink sm:text-lg">
              Si vous vous êtes reconnu dans l&apos;une de ces situations,
              c&apos;est probablement qu&apos;il est temps de faire quelque
              chose.
            </p>
            <Link
              href="/demarrer"
              className="inline-flex min-h-[52px] shrink-0 items-center gap-2 rounded-full bg-volt px-7 text-base font-semibold text-white transition-colors duration-300 hover:bg-volt-deep"
            >
              Parlons du projet
              <ArrowRightIcon size={18} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
