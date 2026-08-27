"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA_LABEL } from "@/lib/data";
import { EASE } from "@/components/motion/Reveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  /* Parallaxe pointeur : valeurs de motion hors du cycle React.
     Amplitude volontairement courte — l'image est en `object-cover`,
     un déplacement plus large découvrirait ses bords. */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const crystalX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const crystalY = useTransform(sy, [-0.5, 0.5], [8, -8]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      {/* Champ lumineux : les couleurs du logo diffusées dans la nuit */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -top-1/4 left-1/2 h-[80vh] w-[80vw] -translate-x-1/3 rounded-full bg-volt/14 blur-[140px]" />
        <div className="absolute right-[-15%] top-1/3 h-[52vh] w-[42vw] rounded-full bg-viole/10 blur-[130px]" />
        <div className="absolute bottom-[-30%] left-[-10%] h-[50vh] w-[45vw] rounded-full bg-glow/6 blur-[120px]" />
      </div>

      {/* Le cristal : élément de composition du hero, jamais un simple
          fond. Mobile, il occupe le bandeau haut et le texte se pose
          dessous ; desktop, il tient la moitié droite. Les fondus le
          raccordent au navy sans laisser voir une seule arête. */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.15, ease: EASE }}
        style={{ x: crystalX, y: crystalY }}
        /* Le raccord se fait par un masque alpha, pas par un calque
           sombre posé dessus : un calque recouvrirait aussi les halos
           du fond et laisserait une arête nette au bord de l'image. */
        className="pointer-events-none absolute inset-x-0 top-0 h-[42dvh] [mask-image:linear-gradient(to_bottom,#000_0%,#000_52%,transparent_96%)] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent_0%,transparent_10%,#000_52%)]"
      >
        <Image
          src="/brand/hero-crystal.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[63%_42%] lg:object-[57%_50%]"
        />
        {/* Assombrissement doux des bords haut et bas de la scène */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(to bottom, rgba(3,5,16,0.8) 0%, rgba(3,5,16,0) 20%, rgba(3,5,16,0) 74%, rgba(3,5,16,0.9) 100%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-4 pb-20 pt-[44dvh] sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-16 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.h1
            {...enter(0.1)}
            className="font-display text-[2.55rem] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
          >
            <span className="block">On transforme</span>
            <span className="block bg-gradient-to-r from-glow via-volt to-viole bg-clip-text text-transparent">
              l&apos;attention
            </span>
            <span className="block">en clients.</span>
          </motion.h1>

          <motion.p
            {...enter(0.28)}
            className="mt-7 max-w-[46ch] text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            BLOO conçoit des sites et des contenus vidéo pensés pour capter,
            convaincre et convertir.
          </motion.p>

          <motion.div {...enter(0.42)} className="mt-10 flex flex-wrap items-center gap-4">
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
          </motion.div>
        </div>

        {/* La colonne droite reste vide : elle réserve la place du
            cristal pour que le texte ne le recouvre jamais. */}
        <div aria-hidden className="hidden lg:col-span-5 lg:block" />
      </div>
    </section>
  );
}
