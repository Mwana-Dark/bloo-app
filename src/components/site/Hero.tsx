"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA_LABEL } from "@/lib/data";
import { HeroVideo } from "@/components/site/HeroVideo";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  /* Parallaxe pointeur : valeurs de motion hors du cycle React.
     Amplitude volontairement courte — le film est en `object-cover`,
     un déplacement plus large découvrirait ses bords. */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const filmX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const filmY = useTransform(sy, [-0.5, 0.5], [8, -8]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  /* L'entrée passe par la classe CSS `.hero-rise` (globals.css) et
     non plus par Motion : Motion écrivait `opacity:0` dans le HTML du
     serveur, donc le hero restait invisible jusqu'à l'hydratation.
     Seul le décalage change d'un bloc à l'autre. */
  const riseDelay = (s: number) =>
    ({ "--rise-delay": `${s}s` }) as React.CSSProperties;

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      {/* Champ lumineux : les couleurs du logo diffusées dans la nuit */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -top-1/4 left-1/2 h-[80vh] w-[80vw] -translate-x-1/3 rounded-full bg-volt/14 blur-[60px] lg:blur-[140px]" />
        <div className="absolute right-[-15%] top-1/3 h-[52vh] w-[42vw] rounded-full bg-viole/10 blur-[60px] lg:blur-[130px]" />
        <div className="absolute bottom-[-30%] left-[-10%] h-[50vh] w-[45vw] rounded-full bg-glow/6 blur-[60px] lg:blur-[120px]" />
      </div>

      {/* À partir de xl, la grille de douze colonnes cède la place à
          deux pistes explicites. La piste de gauche fait 42rem : c'est
          l'emprise réelle du titre, mesurée à 656 px d'encre, plus une
          marge. Tout le reste va au film, qui déborde en plus jusqu'au
          bord de l'écran. Découper en 7/12 laissait 133 px d'espace
          mort entre le texte et la vidéo — de la place perdue, prise
          désormais par le film. */}
      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-16 lg:pt-24 xl:grid-cols-[42rem_1fr] xl:gap-x-10">
        <div className="lg:col-span-7 xl:col-auto">
          <h1
            style={riseDelay(0.1)}
            className="hero-rise font-display text-[2.55rem] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
          >
            <span className="block">On transforme</span>
            <span className="block bg-gradient-to-r from-glow via-volt to-viole bg-clip-text text-transparent">
              l&apos;attention
            </span>
            <span className="block">en clients.</span>
          </h1>

          <p
            style={riseDelay(0.28)}
            className="hero-rise mt-7 max-w-[46ch] text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            BLOO conçoit des sites et des contenus vidéo pensés pour capter,
            convaincre et convertir.
          </p>

          <div
            style={riseDelay(0.42)}
            className="hero-rise mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/demarrer"
              className="group inline-flex items-center gap-2 rounded-full bg-volt px-7 py-4 text-base font-semibold text-white shadow-[0_12px_40px_rgba(46,99,255,0.35)] transition-all duration-300 hover:bg-volt-deep hover:shadow-[0_16px_48px_rgba(46,99,255,0.5)] active:translate-y-px"
            >
              {CTA_LABEL}
            </Link>
            <a
              href="#offres"
              className="inline-flex items-center gap-2 rounded-full border border-white/14 px-7 py-4 text-base font-medium text-ink transition-colors duration-300 hover:border-glow/50 hover:text-glow"
            >
              Voir les offres
              <ArrowDownIcon size={17} aria-hidden />
            </a>
          </div>
        </div>

        {/* Le film occupe la colonne de droite. Étant une cellule de
            la grille et non un calque flottant, il ne peut par
            construction jamais recouvrir le texte : en une colonne il
            se range dessous, sinon il se range à côté. */}
        <div className="lg:col-span-5 xl:col-auto">
          <HeroVideo x={filmX} y={filmY} />
        </div>
      </div>
    </section>
  );
}
