"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr";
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

/*  `slot.accent` est un hex simple ("#f0a8c9") : on le convertit en
    rgba pour ne l'utiliser qu'en trace légère (lavis, filet), jamais en
    aplat. C'est ce qui distingue « l'interface s'adapte à l'image » de
    « chaque tuile devient un site différent ». */
function accentTint(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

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
    /*  Même lift que les tuiles photo, posé sur ce même conteneur qui
        sert de cible à l'IntersectionObserver de chargement différé :
        celui-ci se déconnecte après son premier déclenchement
        (rootMargin 600px), un décalage de survol de quelques pixels ne
        peut donc plus rien perturber une fois la vidéo repérée. */
    <div
      ref={box}
      className="relative h-full w-full overflow-hidden rounded-card border border-white/8 bg-night-900 transition-transform duration-500 ease-out hover:-translate-y-1"
    >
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
  /*  Plus de flèches dans cette section : elles pilotaient une piste
      située loin en dessous de leur position, et la flèche de gauche,
      désactivée au départ, avait tout l'air d'un bouton mort. Les
      points restent — ils sont adjacents à la piste et fonctionnent —
      et le geste de balayage natif fait le reste. */
  const { track, active, goTo } = useCarousel();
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
            {/*  Les formats sont expliqués dans SIGNAL. Ici, on ne
                réexplique rien : on montre. Cette section n'est plus
                qu'une preuve d'exécution. */}
            <h2
              id="ugc-title"
              className="font-display max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
            >
              Des créatifs qu&apos;on regarde.
            </h2>
            <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-ink-dim">
              Vidéo et statique, produits en interne. Ce sont des concepts,
              pas des campagnes clients.
            </p>
          </div>

          {/*  Compteur plutôt que des flèches : les précédentes pilotaient
              une piste hors de leur propre champ de vision et ont été
              retirées. Celui-ci se contente de dire où on est — le
              défilement à la souris, au clavier ou au doigt fait le
              reste. Masqué sur mobile, où les points en bas y suffisent
              déjà. */}
          <div className="hidden shrink-0 items-baseline gap-1.5 font-mono text-sm text-ink-faint lg:flex">
            <span className="text-glow">{String(active + 1).padStart(2, "0")}</span>
            <span>/ {String(total).padStart(2, "0")}</span>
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

          {UGC_PHOTO_SLOTS.map((slot) => (
            <li
              key={slot.id}
              data-slide
              className={`${TILE_HEIGHT} shrink-0 snap-center sm:snap-start`}
              style={{ aspectRatio: `${slot.width}/${slot.height}` }}
            >
              {/*  Lift au survol posé sur ce conteneur plutôt que sur le
                  <li> observé par le carousel : la géométrie que mesure
                  l'IntersectionObserver reste identique, hover ou pas. */}
              <div className="h-full w-full transition-transform duration-500 ease-out hover:-translate-y-1">
                {slot.featured ? (
                  /*  Même liseré dégradé que l'offre mise en avant sur la
                      page (voir Offers.tsx) : c'est déjà, dans ce site,
                      la façon dont BLOO signale « celui-ci d'abord ».
                      Une seule tuile le porte — la reprendre ailleurs
                      diluerait le signal. */
                  <div className="h-full w-full overflow-hidden rounded-card bg-gradient-to-br from-glow/50 via-volt/60 to-viole/50 p-px shadow-[0_20px_60px_rgba(46,99,255,0.25)]">
                    <figure className="group relative h-full w-full overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-night-900">
                      <ConceptBadge />
                      <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-gradient-to-r from-volt to-viole px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                        Sélection
                      </span>
                      {slot.src && (
                        <Image
                          src={slot.src}
                          alt={slot.alt}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 340px, 280px"
                          /* Vedette : chargée sans attendre, comme la
                             vidéo. Elle est la deuxième chose vue dans
                             la section. */
                          priority
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                      <div
                        aria-hidden
                        className="absolute inset-x-0 bottom-0 h-2/5"
                        style={{
                          backgroundImage: `linear-gradient(to top, rgba(3,5,15,0.95), rgba(3,5,15,0.55) 42%, transparent 75%), linear-gradient(to top, ${accentTint(slot.accent, 0.28)}, transparent 55%)`,
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                        <span
                          aria-hidden
                          className="block h-px w-7"
                          style={{ backgroundColor: slot.accent }}
                        />
                        <p className="mt-2.5 text-base font-semibold text-ink">
                          {slot.label}
                        </p>
                      </div>
                    </figure>
                  </div>
                ) : (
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
                    {/*  Lavis neutre pour la lisibilité de la légende, et
                        SOUS lui, une trace de la couleur propre à cette
                        image — c'est tout ce que « l'interface s'adapte »
                        veut dire ici : jamais un aplat, juste un reflet. */}
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-2/5"
                      style={{
                        backgroundImage: `linear-gradient(to top, rgba(3,5,15,0.92), rgba(3,5,15,0.5) 40%, transparent 72%), linear-gradient(to top, ${accentTint(slot.accent, 0.22)}, transparent 55%)`,
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span
                        aria-hidden
                        className="block h-px w-6"
                        style={{ backgroundColor: slot.accent }}
                      />
                      <p className="mt-2 text-sm font-medium text-ink">
                        {slot.label}
                      </p>
                    </div>
                  </figure>
                )}
              </div>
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
