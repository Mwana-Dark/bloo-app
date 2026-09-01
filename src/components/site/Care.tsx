"use client";

import type { CSSProperties } from "react";
import { CARE, formatCarePrice } from "@/lib/offers";
import { useEnter } from "@/lib/use-enter";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

/* ------------------------------------------------------------------ */
/*  BLOO CARE — le périmètre.                                         */
/*                                                                    */
/*  Le nom ne change jamais : ni « socle », ni « abonnement », ni      */
/*  « pack maintenance ». Un client qui lit une facture doit y         */
/*  retrouver exactement le mot vu sur le site.                       */
/*                                                                    */
/*  ------------------------------------------------------------------ */
/*  POURQUOI CETTE COMPOSITION.                                       */
/*                                                                    */
/*  La version précédente empilait deux cartes bordées et un          */
/*  paragraphe de quatre lignes dans une troisième. Sur téléphone,    */
/*  cela donnait une longue surface sombre sans rythme, et surtout    */
/*  l'idée principale — il y a un DEDANS et un DEHORS — n'était nulle */
/*  part : elle se lisait, elle ne se voyait pas.                     */
/*                                                                    */
/*  Ici, cette idée EST la mise en page. Une seule ligne verticale    */
/*  sépare la colonne de gauche de celle de droite : c'est le         */
/*  périmètre lui-même, dessiné. À gauche ce qui est compris, à       */
/*  droite ce qui n'y est pas. Plus aucune carte, plus aucune boîte   */
/*  dans une boîte : des filets, des libellés, du blanc.              */
/*                                                                    */
/*  Sur téléphone la ligne bascule à l'horizontale et les deux        */
/*  colonnes s'empilent — la frontière reste lisible, sans jamais     */
/*  compresser le texte en colonnes de 150 px.                        */
/*                                                                    */
/*  Le mouvement raconte la même chose : le trait se trace, la        */
/*  colonne incluse s'écrit, puis la frontière apparaît, puis la      */
/*  colonne exclue arrive — décalée et plus sourde. Une seule         */
/*  séquence, un seul IntersectionObserver, uniquement `opacity` et   */
/*  `transform`.                                                      */
/* ------------------------------------------------------------------ */

/*  Décomposition d'affichage de `CARE.excluded`, qui reste la source
    contractuelle dans offers.ts et n'a pas été modifiée. Les quatre
    libellés et les deux phrases ci-dessous en sont les morceaux
    littéraux : si cette phrase évolue, mettre à jour ici. */
const HORS_PERIMETRE = [
  "Nouvelle page",
  "Nouvelle fonctionnalité",
  "Refonte graphique",
  "Campagne publicitaire",
];
const HORS_CONDITION = "Prestations à part, devisées avant exécution.";
const HORS_PROMESSE =
  "Vous ne recevrez jamais une facture que vous n'avez pas validée.";

/*  Cadence de la séquence. Assez lente pour qu'on voie l'ordre, assez
    courte pour qu'on n'attende jamais. */
const PAS = 55;
const DEPART_HORS = 260;

export function Care() {
  const reduce = useReducedMotionSafe();
  const [ref, entre] = useEnter<HTMLDivElement>(0.15);

  /*  `reduce` n'arrive qu'après le premier rendu — condition pour ne
      pas casser l'hydratation, voir useReducedMotionSafe. On dérive
      donc au rendu plutôt que de défaire un état dans un effet. */
  const anime = !reduce;
  /*  Sans animation, tout est affiché d'emblée : aucun contenu ne peut
      rester caché si le JavaScript ou le mouvement sont indisponibles. */
  const vu = !anime || entre;

  const apparait = (delai: number): CSSProperties =>
    anime ? { transitionDelay: `${delai}ms` } : undefined!;

  const etat = vu ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0";
  const transition =
    "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none";

  return (
    <section
      id="bloo-care"
      className="relative overflow-hidden py-24 lg:py-32"
      aria-labelledby="care-title"
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[40vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-viole/8 blur-[60px] lg:blur-[120px]"
      />

      <div ref={ref} className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        {/* ---------------- Entête ---------------- */}
        <div className={`${transition} ${etat}`} style={apparait(0)}>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <h2
              id="care-title"
              className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
            >
              {CARE.name}
            </h2>
            <p className="font-display text-2xl font-bold text-glow">
              {formatCarePrice()}
            </p>
          </div>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            {CARE.tagline}
          </p>
        </div>

        {/* ---------------- Le périmètre ---------------- */}
        {/*  Filet supérieur : il se trace avant que quoi que ce soit
            n'apparaisse, et ouvre la séquence. */}
        <div
          aria-hidden
          className={`mt-14 h-px origin-left bg-gradient-to-r from-volt via-viole/60 to-transparent transition-transform duration-700 ease-out motion-reduce:transition-none ${
            vu ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <div className="relative grid grid-cols-1 gap-y-12 pt-10 md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
          {/*  LA FRONTIÈRE. Verticale entre les deux colonnes sur écran
              large, horizontale au-dessus de la seconde sur téléphone :
              dans les deux cas, c'est elle qui dit « à partir d'ici,
              c'est en dehors ». */}
          <div
            aria-hidden
            className={`pointer-events-none absolute left-1/2 top-6 bottom-6 hidden w-px origin-top bg-gradient-to-b from-transparent via-white/18 to-transparent transition-transform duration-700 ease-out motion-reduce:transition-none md:block ${
              vu ? "scale-y-100" : "scale-y-0"
            }`}
            style={apparait(DEPART_HORS - 80)}
          />

          {/* ---------- Dedans ---------- */}
          <div>
            <p
              className={`font-mono text-xs uppercase tracking-[0.22em] text-glow ${transition} ${etat}`}
              style={apparait(PAS)}
            >
              Chaque mois
            </p>
            {/*  Les intitulés sont ceux d'offers.ts, mot pour mot : c'est
                ce qui est vendu, on ne le résume pas. */}
            <ul className="mt-6 flex flex-col">
              {CARE.included.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-baseline gap-4 border-b border-white/6 py-3.5 text-[0.95rem] leading-snug text-ink last:border-b-0 ${transition} ${etat}`}
                  style={apparait(PAS * (i + 2))}
                >
                  <span
                    aria-hidden
                    className="mt-[3px] h-px w-4 shrink-0 bg-volt"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Dehors ---------- */}
          <div className="relative">
            {/*  Sur téléphone la frontière repasse à l'horizontale, juste
                au-dessus de la seconde colonne. */}
            <div
              aria-hidden
              className={`absolute -top-6 left-0 right-0 h-px origin-left bg-gradient-to-r from-white/18 to-transparent transition-transform duration-700 ease-out motion-reduce:transition-none md:hidden ${
                vu ? "scale-x-100" : "scale-x-0"
              }`}
              style={apparait(DEPART_HORS - 80)}
            />

            <p
              className={`font-mono text-xs uppercase tracking-[0.22em] text-ink-faint ${transition} ${etat}`}
              style={apparait(DEPART_HORS)}
            >
              Hors périmètre
            </p>

            {/*  Volontairement plus sourds que la colonne de gauche : la
                hiérarchie dit ce que le texte n'a plus besoin de dire. */}
            <ul className="mt-6 flex flex-col">
              {HORS_PERIMETRE.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-baseline gap-4 border-b border-white/6 py-3.5 text-[0.95rem] leading-snug text-ink-dim last:border-b-0 ${transition} ${etat}`}
                  style={apparait(DEPART_HORS + PAS * (i + 1))}
                >
                  <span aria-hidden className="shrink-0 text-ink-faint">
                    →
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p
              className={`mt-6 text-sm leading-relaxed text-ink-faint ${transition} ${etat}`}
              style={apparait(DEPART_HORS + PAS * 5)}
            >
              {HORS_CONDITION}
            </p>

            {/*  La phrase qui lève l'inquiétude. Elle arrive en dernier,
                et c'est la seule de la colonne en pleine lumière. */}
            <p
              className={`mt-4 max-w-[34ch] text-base font-medium leading-relaxed text-ink ${transition} ${etat}`}
              style={apparait(DEPART_HORS + PAS * 6)}
            >
              {HORS_PROMESSE}
            </p>
          </div>
        </div>

        {/* ---------------- La propriété ---------------- */}
        {/*  Plus une carte bordée : une déclaration, posée sur un filet
            vertical. C'est la phrase que le prospect cherche vraiment. */}
        <div
          className={`mt-20 border-l-2 border-volt pl-6 sm:pl-8 ${transition} ${etat}`}
          style={apparait(DEPART_HORS + PAS * 7)}
        >
          <p className="font-display max-w-[20ch] text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
            {CARE.ownershipTitle}
          </p>
          <p className="mt-4 max-w-[68ch] text-[0.95rem] leading-relaxed text-ink-dim">
            {CARE.ownership}
          </p>
        </div>
      </div>
    </section>
  );
}
