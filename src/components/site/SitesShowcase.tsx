"use client";

import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SITE_SLOTS } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { ConceptBadge } from "@/components/site/ConceptBadge";
import { CarouselDots } from "@/components/site/CarouselDots";
import { useCarousel } from "@/lib/use-carousel";

/* Défilement horizontal des réalisations.
   Desktop : plusieurs cartes visibles, flèches qui se désactivent aux
   extrémités. Mobile : swipe tactile natif avec scroll-snap et
   pagination. Le ratio des cartes (3:2) reprend exactement celui des
   captures, donc `object-cover` ne recadre rien. */
export function SitesShowcase() {
  const { track, active, atStart, atEnd, goTo, step } = useCarousel();

  return (
    <section
      id="sites"
      className="relative overflow-x-clip py-24 lg:py-36"
      aria-labelledby="sites-title"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="sites-title"
              className="font-display max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
            >
              Ce qu&apos;on sait produire.
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-dim">
              Des concepts créés pour montrer notre niveau d&apos;exécution.
              Pas encore des clients : on n&apos;en invente pas.
            </p>
          </div>
          <div className="hidden gap-3 lg:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Projets précédents"
              /*  Une flèche désactivée à 30 % d'opacité reste un bouton
                  qu'on voit et sur lequel on clique sans rien obtenir.
                  `invisible` la retire de la vue mais conserve sa place :
                  la paire ne se décale pas, et plus rien de mort n'est
                  affiché. `disabled` la sort déjà du parcours clavier. */
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/12 text-ink transition-[color,border-color,opacity] duration-300 enabled:hover:border-glow/50 enabled:hover:text-glow disabled:pointer-events-none disabled:invisible"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Projets suivants"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/12 text-ink transition-[color,border-color,opacity] duration-300 enabled:hover:border-glow/50 enabled:hover:text-glow disabled:pointer-events-none disabled:invisible"
            >
              <ArrowRightIcon size={20} />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <ul
          ref={track}
          /* scroll-padding : sans lui, `snap-start` colle la première
             carte au bord et annule visuellement le padding. */
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-4 pb-4 scroll-pl-4 sm:gap-6 sm:px-6 sm:scroll-pl-6 lg:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:scroll-pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
        >
          {SITE_SLOTS.map((slot, i) => (
            <li
              key={slot.id}
              data-slide
              className="w-[88%] shrink-0 snap-center sm:w-[68%] sm:snap-start lg:w-[46%] xl:w-[42%]"
            >
              <figure className="group">
                <div className="relative aspect-3/2 overflow-hidden rounded-card border border-white/8 bg-night-900">
                  <ConceptBadge />
                  {slot.src ? (
                    <Image
                      src={slot.src}
                      alt={slot.alt}
                      fill
                      sizes="(min-width: 1280px) 42vw, (min-width: 1024px) 46vw, (min-width: 640px) 68vw, 88vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-night-800 via-night-900 to-night-950">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                        {slot.label}
                      </span>
                    </div>
                  )}
                  {/* Voile bas : le bord de la capture se fond dans la nuit */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-night-950/70 to-transparent"
                  />
                </div>
                <figcaption className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-medium text-ink">{slot.sector}</span>
                  <span className="text-xs text-ink-faint">concept</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>

      <CarouselDots
        count={SITE_SLOTS.length}
        active={active}
        onSelect={goTo}
        label={(i) => `Aller au projet ${i + 1} : ${SITE_SLOTS[i].sector}`}
      />
    </section>
  );
}
