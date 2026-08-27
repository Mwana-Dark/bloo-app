"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { METHOD_STEPS } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

/* Méthode : timeline verticale. La ligne se remplit avec le scroll,
   elle raconte la progression du projet du brief au lancement. */
export function Method() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="methode" className="relative py-24 lg:py-36" aria-labelledby="methode-title">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <h2
              id="methode-title"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:sticky lg:top-32"
            >
              Une méthode, cinq temps.
            </h2>
          </Reveal>

          <ol ref={ref} className="relative flex flex-col lg:col-span-7 lg:col-start-6">
            {/* Rail + progression */}
            <div aria-hidden className="absolute bottom-4 left-[7px] top-4 w-px bg-white/10" />
            {/* motion-reduce : la ligne reste pleine, pas de scrub */}
            <motion.div
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute bottom-4 left-[6.5px] top-4 w-[2px] origin-top bg-gradient-to-b from-glow via-volt to-viole motion-reduce:scale-y-100!"
            />
            {METHOD_STEPS.map((step, i) => (
              <li key={step.index} className="relative pb-14 pl-12 last:pb-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-volt bg-night-950"
                />
                <Reveal delay={i * 0.05}>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-ink-faint">{step.index}</span>
                    <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-dim">
                    {step.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
