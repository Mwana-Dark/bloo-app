"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { UGC_PHOTO_SLOTS, UGC_VIDEO } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { CarouselDots } from "@/components/site/CarouselDots";
import { ConceptBadge } from "@/components/site/ConceptBadge";
import { useCarousel } from "@/lib/use-carousel";

/*  Portfolio UGC : une piste horizontale à hauteur fixe, sur mobile
    comme sur desktop. Chaque tuile prend le rapport natif de son
    contenu et sa largeur s'ajuste : rien n'est recadré, les accroches
    imprimées sur les visuels restent lisibles en entier. Une grille à
    colonnes égales imposerait au contraire un format unique et rognerait
    les bords.  */

const TILE_HEIGHT = "h-[440px] sm:h-[520px] lg:h-[600px]";

function VideoTile() {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  /* L'affiche ne se télécharge qu'à l'approche du viewport. Un
     `poster` posé dès le rendu part immédiatement — 72 Ko pris sur la
     bande passante du premier écran alors que la section est très loin
     en dessous. `preload="none"` ne couvre pas l'affiche. */
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearby(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* La vidéo n'est téléchargée qu'au clic (preload="none") : le poster
     tient l'espace et le premier rendu reste léger. */
  const play = () => {
    setStarted(true);
    requestAnimationFrame(() => void ref.current?.play().catch(() => {}));
  };

  if (!UGC_VIDEO.src) return null;

  return (
    <div ref={box} className="relative h-full w-full overflow-hidden rounded-card border border-white/8 bg-night-900">
      <ConceptBadge />
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={UGC_VIDEO.src}
        poster={nearby ? (UGC_VIDEO.poster ?? undefined) : undefined}
        width={UGC_VIDEO.width}
        height={UGC_VIDEO.height}
        controls={started}
        playsInline
        preload="none"
        aria-label={UGC_VIDEO.label}
      />
      {!started && (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 grid place-items-center bg-night-950/25 transition-colors duration-300 hover:bg-night-950/10"
          aria-label="Lire la vidéo"
        >
          <span className="inline-flex size-16 items-center justify-center rounded-full border border-white/20 bg-night-950/50 text-glow backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
            <PlayIcon size={26} weight="fill" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}

export function UgcShowcase() {
  const { track, active, atStart, atEnd, goTo, step } = useCarousel();
  const total = UGC_PHOTO_SLOTS.length + (UGC_VIDEO.src ? 1 : 0);

  return (
    <section
      id="ugc"
      className="relative overflow-x-clip py-24 lg:py-36"
      aria-labelledby="ugc-title"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="ugc-title"
              className="font-display max-w-[18ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
            >
              Du contenu qui arrête le pouce.
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-dim">
              Des formats verticaux tournés pour les codes des plateformes,
              pensés pour la marque autant que pour l&apos;algorithme. Ce sont
              des concepts, pas des campagnes clients.
            </p>
          </div>
          <div className="hidden gap-3 lg:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Contenus précédents"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/12 text-ink transition-colors duration-300 enabled:hover:border-glow/50 enabled:hover:text-glow disabled:opacity-30"
            >
              <ArrowLeftIcon size={20} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Contenus suivants"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/12 text-ink transition-colors duration-300 enabled:hover:border-glow/50 enabled:hover:text-glow disabled:opacity-30"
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
             tuile au bord et annule visuellement le retrait. */
          className="no-scrollbar mt-12 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain scroll-pl-4 px-4 pb-4 sm:gap-5 sm:px-6 sm:scroll-pl-6 lg:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:scroll-pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
        >
          <li
            data-slide
            className={`${TILE_HEIGHT} shrink-0 snap-center sm:snap-start`}
            style={{ aspectRatio: `${UGC_VIDEO.width}/${UGC_VIDEO.height}` }}
          >
            <VideoTile />
          </li>

          {UGC_PHOTO_SLOTS.map((slot, i) => (
            <li
              key={slot.id}
              data-slide
              className={`${TILE_HEIGHT} shrink-0 snap-center sm:snap-start`}
              style={{ aspectRatio: `${slot.width}/${slot.height}` }}
            >
              <figure className="group relative h-full w-full overflow-hidden rounded-card border border-white/8 bg-night-900">
                <ConceptBadge />
                {slot.src ? (
                  <Image
                    src={slot.src}
                    alt={slot.alt}
                    fill
                    /* La tuile a exactement le rapport de l'image :
                       `cover` remplit sans rien rogner. */
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 280px"
                    loading="lazy"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-night-800 to-night-950">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                      {slot.label}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden
                  className={`absolute inset-0 ${
                    i % 2 === 0
                      ? "bg-gradient-to-t from-volt/10 to-transparent"
                      : "bg-gradient-to-t from-viole/10 to-transparent"
                  }`}
                />
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>

      <CarouselDots
        count={total}
        active={active}
        onSelect={goTo}
        label={(i) => (i === 0 ? "Aller à la vidéo" : `Aller au contenu ${i}`)}
      />
    </section>
  );
}
