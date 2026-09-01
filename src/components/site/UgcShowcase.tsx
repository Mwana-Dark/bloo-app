"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { UGC_PHOTO_SLOTS, UGC_VIDEO } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";
import { CarouselDots } from "@/components/site/CarouselDots";
import { ConceptBadge } from "@/components/site/ConceptBadge";
import { useEnter } from "@/lib/use-enter";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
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

/* ------------------------------------------------------------------ */
/*  Les formats.                                                      */
/*                                                                    */
/*  La section ne montrait que des vidéos et laissait croire que BLOO */
/*  n'en produit pas d'autres. Ce n'est pas exact : les visuels du    */
/*  carrousel comprennent déjà des créatifs statiques. Cet index le   */
/*  rend lisible avant même qu'on fasse défiler.                      */
/*                                                                    */
/*  Ce sont des FORMATS DE PRODUCTION, pas des offres commerciales :  */
/*  aucun prix, aucun pack, aucun engagement n'est introduit ici, et  */
/*  offers.ts n'est pas touché. Le périmètre de chaque prestation     */
/*  continue de se fixer au devis, comme partout ailleurs sur le      */
/*  site.                                                             */
/* ------------------------------------------------------------------ */
const FORMATS = [
  {
    index: "01",
    famille: "UGC vidéo",
    items: [
      "Face caméra",
      "Démonstration",
      "Témoignage",
      "Hook",
      "Publicité verticale",
    ],
  },
  {
    index: "02",
    famille: "UGC statique",
    items: [
      "Créatif publicitaire",
      "Visuel produit",
      "Carrousel",
      "Concept graphique",
      "Social ad",
    ],
  },
] as const;

export function UgcShowcase() {
  const { track, active, atStart, atEnd, goTo, step } = useCarousel();
  const total = UGC_PHOTO_SLOTS.length + (UGC_VIDEO.src ? 1 : 0);

  /*  Une seule cible observée pour toute la séquence des formats ; le
      décalage entre les lignes se joue en CSS. */
  const reduce = useReducedMotionSafe();
  const [refFormats, entre] = useEnter<HTMLDivElement>(0.2);
  const anime = !reduce;
  const vu = !anime || entre;

  return (
    <section
      id="ugc"
      className="relative overflow-x-clip py-24 lg:py-36"
      aria-labelledby="ugc-title"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-glow">
              Contenu créatif
            </p>
            {/*  Le titre fait le repositionnement à lui seul : trois mots,
                trois familles, et l'idée que BLOO ne se limite pas à la
                vidéo passe avant même la première ligne de texte. */}
            <h2
              id="ugc-title"
              className="font-display mt-4 max-w-[14ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
            >
              Vidéo. UGC. Statique.
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-dim">
              Des créatifs pensés pour une seule chose : arrêter le pouce. Le
              format suit le message, jamais l&apos;inverse. Ce sont des
              concepts, pas des campagnes clients.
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

        {/* ---------------- Index des formats ---------------- */}
        {/*  Deux familles, deux filets qui se tracent, des libellés qui
            s'écrivent l'un après l'autre. Aucune carte : le rythme vient
            de la typographie et du blanc, pas d'une nouvelle boîte.
            La seconde famille est décalée sur grand écran — la
            composition n'est pas symétrique, elle est lue. */}
        <div ref={refFormats} className="mt-16 flex flex-col gap-10 sm:gap-12">
          {FORMATS.map((f, fi) => (
            <div
              key={f.index}
              className={fi === 1 ? "lg:pl-[12%]" : undefined}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-ink-faint">{f.index}</span>
                <h3 className="font-display text-lg font-bold uppercase tracking-[0.14em] text-ink sm:text-xl">
                  {f.famille}
                </h3>
                {/*  Le filet prolonge le titre jusqu'au bord : il donne la
                    largeur éditoriale sans dessiner de cadre. */}
                <span
                  aria-hidden
                  className={`h-px flex-1 origin-left transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    fi === 0
                      ? "bg-gradient-to-r from-volt to-transparent"
                      : "bg-gradient-to-r from-viole to-transparent"
                  } ${vu ? "scale-x-100" : "scale-x-0"}`}
                  style={
                    anime ? { transitionDelay: `${fi * 160}ms` } : undefined
                  }
                />
              </div>

              <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2.5">
                {f.items.map((item, i) => (
                  <li
                    key={item}
                    className={`flex items-center gap-3 text-[0.95rem] text-ink-dim transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                      vu ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
                    }`}
                    style={
                      anime
                        ? { transitionDelay: `${fi * 160 + 120 + i * 55}ms` }
                        : undefined
                    }
                  >
                    {item}
                    {/*  Séparateur en FIN d'élément, jamais en tête :
                        placé devant, il se retrouvait seul en début de
                        ligne dès que la liste se repliait sur mobile. */}
                    {i < f.items.length - 1 && (
                      <span aria-hidden className="text-ink-faint/50">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/*  Ce que ces formats sont, et ce qu'ils ne sont pas. Dit ici
              plutôt que découvert au devis. */}
          <p
            className={`max-w-[62ch] text-sm leading-relaxed text-ink-faint transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              vu ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
            }`}
            style={anime ? { transitionDelay: "760ms" } : undefined}
          >
            Ce sont des formats de production, pas des offres séparées. Ce
            qu&apos;on réalise, en quelle quantité et sous quels formats se
            fixe au devis.
          </p>
        </div>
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
