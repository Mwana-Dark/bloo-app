"use client";

import { motion } from "motion/react";
import { CHAIN } from "@/lib/data";
import { EASE, Reveal } from "@/components/motion/Reveal";

/* La trajectoire : cinq maillons qui s'allument en séquence.
   L'animation raconte l'ordre réel du parcours client, de la première
   seconde d'attention à la signature. */
export function Chain() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-36" aria-labelledby="chain-title">
      <div
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-[50vh] -translate-y-1/2 bg-gradient-to-r from-volt/6 via-viole/5 to-transparent blur-[60px] lg:blur-[100px]"
      />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="chain-title"
            className="font-display max-w-[18ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            On ne vend pas du design.
          </h2>
          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            On construit la trajectoire qui transforme un inconnu en client.
            Chaque maillon a un rôle, et ils travaillent dans cet ordre.
          </p>
        </Reveal>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.18 }}
          className="mt-16 flex flex-col lg:mt-20 lg:flex-row lg:items-stretch"
        >
          {CHAIN.map((link, i) => (
            <li key={link.word} className="flex flex-1 flex-col lg:flex-row lg:items-start">
              {i > 0 && (
                <motion.span
                  aria-hidden
                  variants={{
                    hidden: { scaleY: 0, scaleX: 1 },
                    show: { scaleY: 1, scaleX: 1 },
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="my-2 ml-[7px] h-10 w-px origin-top bg-gradient-to-b from-volt to-viole/60 lg:mx-2 lg:mt-[7px] lg:h-px lg:w-full lg:flex-1 lg:origin-left lg:bg-gradient-to-r"
                  style={{ transformOrigin: "top left" }}
                />
              )}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.55, ease: EASE }}
                className="shrink-0 lg:w-40 xl:w-44"
              >
                <span aria-hidden className="block size-[15px] rounded-full bg-volt shadow-[0_0_18px_rgba(46,99,255,0.8)]" />
                <h3 className="font-display mt-4 text-xl font-bold uppercase tracking-wide text-ink xl:text-2xl">
                  {link.word}
                </h3>
                <p className="mt-1.5 text-sm text-ink-dim">{link.text}</p>
              </motion.div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
