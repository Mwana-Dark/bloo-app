"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/* Le bouton magnétique reste un lien de navigation interne */
const MotionLink = motion.create(Link);
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, CTA_LABEL } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

/* Le grand moment centré de la page : une question, un bouton.
   Le bouton est magnétique : il vient chercher le curseur. */
export function FinalCta() {
  const zone = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 140, damping: 16 });
  const y = useSpring(my, { stiffness: 140, damping: 16 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !zone.current) return;
    const r = zone.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.22);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="relative overflow-hidden py-32 lg:py-44" aria-labelledby="cta-title">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[70vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/12 blur-[60px] lg:blur-[140px]" />
        <div className="absolute bottom-0 right-[10%] h-[36vh] w-[30vw] rounded-full bg-viole/10 blur-[60px] lg:blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[900px] px-4 text-center sm:px-6">
        <Reveal>
          <h2
            id="cta-title"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            Prêt à faire
            <span className="block bg-gradient-to-r from-glow via-volt to-viole bg-clip-text text-transparent">
              du bruit ?
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-[42ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            Racontez-nous votre marque. On vous dit ce qu&apos;on en ferait,
            sans détour et sans jargon.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div
            ref={zone}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="mt-12 inline-block p-6"
          >
            <MotionLink
              href="/demarrer"
              style={{ x, y }}
              className="group inline-flex items-center gap-3 rounded-full bg-volt px-9 py-5 text-lg font-semibold text-white shadow-[0_16px_60px_rgba(46,99,255,0.45)] transition-colors duration-300 hover:bg-volt-deep"
            >
              {CTA_LABEL}
              <ArrowRightIcon
                size={20}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </MotionLink>
          </div>
          <p className="mt-4 text-sm text-ink-faint">
            ou écrivez-nous :{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-ink-dim underline decoration-white/20 underline-offset-4 transition-colors hover:text-glow"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
