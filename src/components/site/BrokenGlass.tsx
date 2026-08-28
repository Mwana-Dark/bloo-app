"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

/* ------------------------------------------------------------------ */
/*  Verre brisé : la marque du prospect est fissurée, BLOO ramasse    */
/*  les morceaux. Un seul pattern de fracture, dessiné à la main :    */
/*  les polygones (clip-path) et les fissures (SVG) partagent les     */
/*  mêmes sommets, donc les traits suivent exactement les éclats.     */
/*  Coordonnées en % du panneau. Point d'impact : (42, 46).           */
/*                                                                    */
/*  Deux interactions distinctes :                                    */
/*  - le défilement fait entrer le panneau (fondu, montée, légère     */
/*    convergence) ;                                                  */
/*  - le curseur est l'interaction principale : il recolle la vitre,  */
/*    l'illumine et révèle les mentions gravées.                      */
/*  Sans survol possible (tactile), le défilement pilote aussi la     */
/*  révélation pour conserver l'effet de découverte.                  */
/* ------------------------------------------------------------------ */

const IMPACT = { x: 42, y: 46 };

type Shard = { points: [number, number][] };

const SHARDS: Shard[] = [
  { points: [[34, 32], [52, 30], [58, 44], [42, 46]] },
  { points: [[42, 46], [58, 44], [54, 60], [40, 62]] },
  { points: [[34, 32], [42, 46], [40, 62], [30, 50]] },
  { points: [[22, 0], [62, 0], [52, 30], [34, 32]] },
  { points: [[62, 0], [100, 0], [100, 26], [58, 44], [52, 30]] },
  { points: [[100, 26], [100, 72], [54, 60], [58, 44]] },
  { points: [[100, 72], [100, 100], [64, 100], [54, 60]] },
  { points: [[64, 100], [36, 100], [40, 62], [54, 60]] },
  { points: [[36, 100], [0, 100], [0, 78], [30, 50], [40, 62]] },
  { points: [[0, 26], [34, 32], [30, 50], [0, 78]] },
  { points: [[0, 26], [0, 0], [22, 0], [34, 32]] },
];

/* Fissures principales = arêtes partagées entre éclats */
const CRACK_MAIN = [
  "M42 46L34 32", "M42 46L58 44", "M42 46L40 62",
  "M34 32L52 30", "M52 30L58 44", "M58 44L54 60",
  "M54 60L40 62", "M40 62L30 50", "M30 50L34 32",
  "M34 32L22 0", "M52 30L62 0", "M58 44L100 26",
  "M54 60L100 72", "M54 60L64 100", "M40 62L36 100",
  "M30 50L0 78", "M34 32L0 26",
];

/* Micro-fissures décoratives autour de l'impact */
const CRACK_FINE = [
  "M42 46L46 41", "M42 46L38 50", "M42 46L45 50",
  "M48 31L47 26", "M56 52L61 53", "M35 57L31 60",
  "M44 15L47 12", "M17 40L13 38", "M70 82L74 85",
];

function centroid(points: [number, number][]) {
  const n = points.length;
  return {
    x: points.reduce((a, p) => a + p[0], 0) / n,
    y: points.reduce((a, p) => a + p[1], 0) / n,
  };
}

/* Écartement déterministe propre à chaque éclat. Amplitude courte :
   on doit lire « quelque chose est cassé », pas une explosion. */
function jitter(seed: number) {
  const r = (n: number) => {
    const s = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  return {
    x: (r(1) - 0.5) * 30,
    y: (r(2) - 0.5) * 24,
    rotate: (r(3) - 0.5) * 3.6,
  };
}

/*  Quatre mentions seulement, logées dans les angles laissés libres
    par le grand mot central. Discrètes au repos, elles se révèlent
    quand le visiteur entre dans le panneau.  */
const ETCHED = [
  { text: "attention perdue", x: 4, y: 9, drift: -7, onMobile: true },
  { text: "contenu invisible", x: 50, y: 12, drift: 7, onMobile: true },
  { text: "crédibilité fragile", x: 58, y: 84, drift: 6, onMobile: false },
  { text: "zéro conversion", x: 5, y: 88, drift: -6, onMobile: true },
] as const;

/*  La typographie rejoue le récit : le titre se fracture (deux lignes
    qui glissent en sens inverse et restent désalignées), le payoff se
    recolle (deux lignes qui convergent et s'alignent). Le décalage
    permanent du titre est porté par une classe CSS et non par un
    transform : il survit à `prefers-reduced-motion`.  */
const slideFrom = (dx: number): Variants => ({
  hidden: { opacity: 0, x: dx },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
});

const fractureLeft = slideFrom(-70);
const fractureRight = slideFrom(70);

type PaneMotion = {
  scatter: MotionValue<number>;
  pull: MotionValue<number>;
  mx: MotionValue<number>;
  my: MotionValue<number>;
};

/*  Un éclat compose trois influences, toutes hors du cycle de rendu
    React : son écartement propre, la convergence d'entrée pilotée par
    le défilement, et l'attraction du curseur qui le ramène vers zéro
    tout en lui donnant une profondeur de parallaxe.  */
function GlassShard({
  shard,
  seed,
  motionValues,
  reduce,
}: {
  shard: Shard;
  seed: number;
  motionValues: PaneMotion;
  reduce: boolean;
}) {
  const { scatter, pull, mx, my } = motionValues;
  const j = jitter(seed);
  const c = centroid(shard.points);
  /* Les éclats périphériques dérivent plus que ceux du point d'impact */
  const depth = 0.35 + Math.min(Math.hypot(c.x - IMPACT.x, c.y - IMPACT.y) / 52, 1) * 0.85;

  const x = useTransform<number, number>(
    [scatter, pull, mx],
    ([s, p, m]) => j.x * s * (1 - 0.88 * p) + m * 34 * depth,
  );
  const y = useTransform<number, number>(
    [scatter, pull, my],
    ([s, p, m]) => j.y * s * (1 - 0.88 * p) + m * 22 * depth,
  );
  const rotate = useTransform<number, number>(
    [scatter, pull],
    ([s, p]) => j.rotate * s * (1 - 0.9 * p),
  );
  /* La tranche s'éclaire quand la vitre se rassemble */
  const edge = useTransform(pull, [0, 1], [0.16, 0.5]);
  const boxShadow = useMotionTemplate`inset 0 0 0 1px rgba(160,190,250,${edge})`;

  const clip = `polygon(${shard.points.map(([px, py]) => `${px}% ${py}%`).join(", ")})`;

  return (
    <motion.div
      aria-hidden
      style={reduce ? { clipPath: clip } : { clipPath: clip, x, y, rotate }}
      className="absolute inset-0 will-change-transform"
    >
      {/* Matière : verre teinté nuit, liseré de lumière sur la tranche */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(132deg, rgba(46,99,255,0.22) 0%, rgba(14,22,52,0.82) 38%, rgba(8,13,34,0.9) 62%, rgba(139,61,240,0.16) 100%)",
          boxShadow: reduce ? "inset 0 0 0 1px rgba(160,190,250,0.16)" : boxShadow,
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "linear-gradient(118deg, rgba(123,216,255,0.14) 0%, transparent 34%, transparent 68%, rgba(139,61,240,0.1) 100%)",
          mixBlendMode: "screen",
        }}
      />
      {/* Le grand mot est répliqué dans chaque éclat : c'est lui, et lui
          seul, qui doit se lire fracturé. */}
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="font-display text-center font-extrabold uppercase leading-[0.95] text-ink/45"
          style={{ fontSize: "clamp(2.2rem, 11cqw, 7rem)", letterSpacing: "-0.02em" }}
        >
          <span className="block">Votre</span>
          <span className="block">marque</span>
        </div>
      </div>
    </motion.div>
  );
}

/*  Rendues une seule fois au-dessus du panneau : dupliquées par éclat,
    l'écartement les couperait en deux et les rendrait illisibles.  */
function EtchedLabel({
  label,
  pull,
  reduce,
}: {
  label: (typeof ETCHED)[number];
  pull: MotionValue<number>;
  reduce: boolean;
}) {
  /* Presque effacées au repos, pleinement lisibles à la découverte */
  const opacity = useTransform(pull, [0, 1], [0.3, 1]);
  const x = useTransform(pull, [0, 1], [0, label.drift]);

  return (
    <motion.span
      style={{
        left: `${label.x}%`,
        top: `${label.y}%`,
        opacity: reduce ? 0.85 : opacity,
        x: reduce ? 0 : x,
      }}
      /* Mobile : trois mentions suffisent, la quatrième tomberait trop
         près du grand mot sur un panneau moins large. */
      className={`absolute font-mono text-[clamp(0.66rem,0.95cqw,0.84rem)] uppercase tracking-[0.16em] text-glow [text-shadow:0_1px_12px_rgba(3,5,16,0.95)] sm:tracking-[0.2em] ${
        label.onMobile ? "" : "hidden sm:block"
      }`}
    >
      {label.text}
    </motion.span>
  );
}

/* Le tactile n'a pas de survol : la découverte y passe par le scroll. */
function useCanHover() {
  const [canHover, setCanHover] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setCanHover(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return canHover;
}

export function BrokenGlass() {
  const paneRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const canHover = useCanHover();

  /* Entrée au défilement : montée discrète et légère convergence. */
  const { scrollYProgress } = useScroll({
    target: paneRef,
    offset: ["start end", "center center"],
  });
  const scatterRaw = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const scatter = useSpring(scatterRaw, { stiffness: 42, damping: 24 });
  const riseRaw = useTransform(scrollYProgress, [0, 1], [46, 0]);
  const rise = useSpring(riseRaw, { stiffness: 46, damping: 26 });

  /* Interaction principale : le curseur recolle et illumine. */
  const pullRaw = useMotionValue(0);
  const pull = useSpring(pullRaw, { stiffness: 48, damping: 20 });
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 38, damping: 26 });
  const my = useSpring(myRaw, { stiffness: 38, damping: 26 });

  /* Sans survol, c'est le défilement qui révèle progressivement. */
  const pullFromScroll = useTransform(scrollYProgress, [0.4, 0.92], [0, 1]);
  useMotionValueEvent(pullFromScroll, "change", (v) => {
    if (!canHover) pullRaw.set(v);
  });

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce || !canHover || !paneRef.current) return;
    const r = paneRef.current.getBoundingClientRect();
    mxRaw.set((e.clientX - r.left) / r.width - 0.5);
    myRaw.set((e.clientY - r.top) / r.height - 0.5);
    pullRaw.set(1);
  };
  const onPointerLeave = () => {
    if (!canHover) return;
    pullRaw.set(0);
    mxRaw.set(0);
    myRaw.set(0);
  };

  const motionValues: PaneMotion = { scatter, pull, mx, my };

  /* Halo qui suit le curseur : la lumière passe derrière la vitre */
  const glowX = useTransform(mx, (v) => `${50 + v * 88}%`);
  const glowY = useTransform(my, (v) => `${50 + v * 88}%`);
  const glowOpacity = useTransform(pull, [0, 1], [0, 1]);
  const glow = useMotionTemplate`radial-gradient(42% 54% at ${glowX} ${glowY}, rgba(123,216,255,0.20), rgba(46,99,255,0.11) 44%, transparent 74%)`;

  return (
    <section
      className="relative overflow-x-clip py-12 sm:py-16 lg:py-20"
      aria-labelledby="broken-title"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* 01 — LE MESSAGE. Fort mais maîtrisé : il annonce, le verre
            porte. Les deux lignes glissent en sens inverse et restent
            désalignées, la faille est typographique avant d'être dans
            le verre. */}
        <motion.div
          className="text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2
            id="broken-title"
            /* Échelles calées sur la largeur réellement rendue par la
               police display : « NE SUFFIT PLUS. » mesure 9,97 fois sa
               taille de police, décalage compris. */
            className="font-display mx-auto text-[clamp(1.45rem,5.9vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight"
          >
            <motion.span variants={fractureLeft} className="block text-ink">
              Un beau site
            </motion.span>
            <motion.span
              variants={fractureRight}
              className="block pl-[4%] text-ink sm:pl-[6%]"
            >
              ne suffit{" "}
              <span className="bg-gradient-to-br from-glow via-volt to-viole bg-clip-text text-transparent">
                plus.
              </span>
            </motion.span>
          </h2>
          <motion.p
            variants={slideFrom(0)}
            className="mx-auto mt-4 max-w-[30ch] text-[clamp(0.95rem,2.2vw,1.35rem)] leading-[1.5] text-ink-dim sm:max-w-[46ch]"
          >
            Votre produit est bon. Si votre image ne le montre pas,
            l&apos;attention part <span className="text-ink">ailleurs</span>.
          </motion.p>
        </motion.div>

        {/* 02 — LE VISUEL. Sa propre zone, généreuse : aucun texte de la
            section ne passe par-dessus. */}
        <motion.div
          ref={paneRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            containerType: "inline-size",
            perspective: "1200px",
            y: reduce ? 0 : rise,
          }}
          className="relative mt-7 aspect-[2/3] w-full sm:mt-9 sm:aspect-[7/5] lg:mt-10 lg:aspect-[2/1]"
          role="img"
          aria-label="Panneau de verre brisé portant les mots « votre marque », gravé des mentions : attention perdue, contenu invisible, crédibilité fragile, zéro conversion"
        >
          {/* Lueur d'arrière-plan : le panneau se détache de la nuit */}
          <div
            aria-hidden
            className="absolute inset-[-12%]"
            style={{
              background:
                "radial-gradient(58% 55% at 42% 46%, rgba(46,99,255,0.15), transparent 68%)",
            }}
          />

          {SHARDS.map((shard, i) => (
            <GlassShard
              key={i}
              shard={shard}
              seed={i + 1}
              motionValues={motionValues}
              reduce={reduce}
            />
          ))}

          {/* Halo de découverte, sous les mentions et les fissures */}
          {!reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: glow, opacity: glowOpacity, mixBlendMode: "screen" }}
            />
          )}

          <div aria-hidden className="pointer-events-none absolute inset-0">
            {ETCHED.map((l) => (
              <EtchedLabel key={l.text} label={l} pull={pull} reduce={reduce} />
            ))}
          </div>

          {/* Les fissures, tracées sur les arêtes exactes des éclats */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <g fill="none" stroke="rgba(170,200,250,0.10)" strokeWidth={2.6} vectorEffect="non-scaling-stroke">
              {CRACK_MAIN.map((d) => (
                <path key={d} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g fill="none" stroke="rgba(198,220,252,0.34)" strokeWidth={1} vectorEffect="non-scaling-stroke">
              {CRACK_MAIN.map((d) => (
                <path key={d} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            <g fill="none" stroke="rgba(198,220,252,0.16)" strokeWidth={0.75} vectorEffect="non-scaling-stroke">
              {CRACK_FINE.map((d) => (
                <path key={d} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
          </svg>
        </motion.div>

        {/* 03 — L'EXPLICATION, entièrement détachée du verre. */}
        <motion.div
          className="mt-9 text-center lg:mt-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delayChildren: 0.1 }}
        >
          {/* Aucune largeur maximale : « ON RECONSTRUIT » mesure 10,93
              fois sa taille de police et doit tenir sur une ligne, la
              césure étant portée par le saut de ligne explicite. */}
          <p className="font-display font-extrabold leading-[0.92] tracking-tight">
            <motion.span
              variants={fractureLeft}
              className="block text-[clamp(0.75rem,2.6vw,1.5rem)] font-bold uppercase tracking-[0.12em] text-ink sm:tracking-[0.18em]"
            >
              On ramasse les morceaux.
            </motion.span>
            <motion.span
              variants={fractureRight}
              className="mt-4 block bg-gradient-to-br from-glow via-volt to-viole bg-clip-text text-[clamp(1.5rem,6.5vw,5rem)] uppercase text-transparent drop-shadow-[0_8px_40px_rgba(46,99,255,0.35)]"
            >
              On reconstruit
              <br />
              plus fort.
            </motion.span>
          </p>

          {/* L'équation se lit d'un trait plutôt qu'en paragraphe. Chaque
              opérateur est soudé à son terme, donc au repli sur mobile un
              « = » ne se retrouve jamais seul en fin de ligne. */}
          <motion.div
            variants={slideFrom(0)}
            className="mx-auto mt-9 flex max-w-[52rem] flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[clamp(0.75rem,1.9vw,1.1rem)] font-semibold uppercase tracking-[0.13em]"
          >
            <span className="text-ink">Site</span>
            <span className="flex items-center gap-x-4">
              <span aria-hidden className="text-volt">
                +
              </span>
              <span className="text-ink">Contenu vidéo</span>
            </span>
            <span className="flex items-center gap-x-4">
              <span aria-hidden className="text-volt">
                +
              </span>
              <span className="text-ink">Crédibilité</span>
            </span>
            <span className="flex items-center gap-x-4">
              <span aria-hidden className="text-volt">
                =
              </span>
              <span className="bg-gradient-to-r from-glow to-viole bg-clip-text text-transparent">
                Marque qui convertit
              </span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
