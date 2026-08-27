"use client";

import { motion } from "motion/react";
import { WHY_BLOO } from "@/lib/data";
import { EASE, Reveal } from "@/components/motion/Reveal";

/* Manifeste : quatre mots immenses, contour seul, qui se remplissent
   de lumière à l'entrée dans le viewport. Le remplissage EST le
   message : BLOO donne de la substance à ce qui n'était qu'un mot. */

function FilledWord({ word }: { word: string }) {
  /* Le déclencheur vit sur le parent NON clippé : Chromium mesure
     l'intersection après clip-path, donc un span masqué à 100% ne
     franchirait jamais le seuil de visibilité. */
  return (
    <motion.span
      className="relative inline-block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      <span aria-hidden className="text-stroke select-none">
        {word}
      </span>
      <motion.span
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          show: {
            clipPath: "inset(0 0% 0 0)",
            transition: { duration: 1.1, delay: 0.15, ease: EASE },
          },
        }}
        className="absolute inset-0 bg-gradient-to-r from-glow via-volt to-viole bg-clip-text text-transparent"
      >
        {word}
      </motion.span>
      <span className="sr-only">{word}</span>
    </motion.span>
  );
}

export function WhyBloo() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36" aria-labelledby="why-title">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="why-title"
            className="font-display max-w-[20ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            Ce qu&apos;on défend, sur chaque projet.
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16 lg:mt-24 lg:gap-24">
          {WHY_BLOO.map((item, i) => (
            <Reveal
              key={item.word}
              className={i % 2 === 1 ? "lg:self-end lg:text-right" : ""}
            >
              <p
                aria-hidden
                className="font-display text-[clamp(2.6rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
              >
                <FilledWord word={item.word} />
              </p>
              <p
                className={`mt-5 max-w-[44ch] text-base leading-relaxed text-ink-dim sm:text-lg ${
                  i % 2 === 1 ? "lg:ml-auto" : ""
                }`}
              >
                <span className="sr-only">{item.word}. </span>
                {item.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
