"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PARCOURS } from "@/lib/offers";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

/* ------------------------------------------------------------------ */
/*  Comment ça se passe.                                              */
/*                                                                    */
/*  Placée juste sous les prix, cette section répond à la question    */
/*  qui suit immédiatement la lecture d'un montant : « et             */
/*  concrètement, je fais quoi ? »                                    */
/*                                                                    */
/*  Elle dit aussi ce qui n'existe pas : aucun paiement sur le site.  */
/*  Pas de panier, pas de bouton d'achat, pas de lien Stripe. Rien    */
/*  n'est dû avant un devis signé. C'est un argument, pas un manque.  */
/*                                                                    */
/*  ------------------------------------------------------------------ */
/*  L'ANIMATION — ce qu'elle fait, et surtout ce qu'elle ne fait pas. */
/*                                                                    */
/*  Le rail se remplit à mesure qu'on descend et l'étape traversée    */
/*  s'allume : on ne lit pas une liste, on avance dans un parcours.   */
/*                                                                    */
/*  Trois règles tenues :                                             */
/*                                                                    */
/*  1. AUCUNE prise de contrôle du défilement. Pas de `scroll`        */
/*     listener, pas de `scrollTo`, pas de section collante qui       */
/*     retient le doigt. Deux IntersectionObserver, c'est tout : le   */
/*     navigateur calcule, on se contente d'écouter.                  */
/*                                                                    */
/*  2. Le HTML du serveur est COMPLET et VISIBLE. On n'arme l'effet   */
/*     qu'après montage, et seulement pour les étapes situées sous la */
/*     ligne de flottaison — même principe que Reveal. Si le          */
/*     JavaScript échoue, les six étapes restent lisibles.            */
/*                                                                    */
/*  3. Seuls `opacity` et `transform` sont animés : le compositeur    */
/*     s'en charge, la mise en page n'est jamais recalculée. Sur un   */
/*     téléphone, c'est la différence entre fluide et saccadé.        */
/*                                                                    */
/*  `prefers-reduced-motion` coupe tout : rien n'est armé, tout est   */
/*  affiché d'emblée, sans transition.                                */
/* ------------------------------------------------------------------ */

/*  Bande d'activation : une étape devient « active » quand elle
    traverse la zone centrale de l'écran. Les marges négatives
    rétrécissent la zone d'observation à cette bande. */
const BANDE_ACTIVE = "-45% 0px -45% 0px";

export function Parcours() {
  const reduce = useReducedMotionSafe();
  const etapes = useRef<(HTMLLIElement | null)[]>([]);

  /*  `arme` reste faux au rendu serveur et au premier rendu client :
      aucune classe d'animation n'est écrite, donc aucun désaccord
      d'hydratation possible. */
  const [arme, setArme] = useState(false);
  const [vues, setVues] = useState<Set<number>>(new Set());
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (reduce) return;
    const noeuds = etapes.current.filter((n): n is HTMLLIElement => n !== null);
    if (noeuds.length === 0) return;

    /*  Ce qui est déjà à l'écran ne doit surtout pas être masqué pour
        être ensuite révélé : on le marque vu avant d'armer. Les deux
        états partent dans le même rendu, il n'y a pas de clignotement. */
    const deja = new Set<number>();
    noeuds.forEach((n, i) => {
      if (n.getBoundingClientRect().top < window.innerHeight * 0.9) deja.add(i);
    });
    setVues(deja);
    setArme(true);

    /*  Observateur 1 — la révélation. Sens unique : une étape vue
        le reste, remonter ne la fait pas disparaître. */
    const revele = new IntersectionObserver(
      (entries) => {
        const nouvelles: number[] = [];
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = noeuds.indexOf(e.target as HTMLLIElement);
          if (i >= 0) nouvelles.push(i);
        }
        if (nouvelles.length) {
          setVues((prec) => {
            const suite = new Set(prec);
            nouvelles.forEach((i) => suite.add(i));
            return suite;
          });
        }
      },
      { threshold: 0.35 },
    );

    /*  Observateur 2 — l'étape en cours. On retient la dernière qui a
        traversé la bande centrale : c'est elle que le lecteur regarde. */
    const courante = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = noeuds.indexOf(e.target as HTMLLIElement);
          if (i >= 0) setActive(i);
        }
      },
      { rootMargin: BANDE_ACTIVE, threshold: 0 },
    );

    noeuds.forEach((n) => {
      revele.observe(n);
      courante.observe(n);
    });
    return () => {
      revele.disconnect();
      courante.disconnect();
    };
  }, [reduce]);

  const total = PARCOURS.length;

  /*  `reduce` vaut false au premier rendu et ne devient vrai qu'après
      lecture de la requête média — sans quoi l'hydratation casserait,
      voir useReducedMotionSafe. L'effet a donc déjà pu armer
      l'animation quand la préférence arrive.

      D'où ce dérivé plutôt qu'une remise à zéro dans l'effet : on ne
      défait rien, on cesse simplement d'en tenir compte au rendu. Les
      étapes redeviennent visibles et le rail plein dans le même rendu,
      sans cascade de mises à jour. */
  const anime = arme && !reduce;

  /*  Remplissage du rail. Tant que rien n'est animé — serveur, mouvement
      réduit, JavaScript absent — le rail est plein : il décrit alors un
      parcours complet plutôt qu'un compteur figé à zéro. */
  const progression = !anime ? 1 : (active + 1) / total;

  return (
    <section
      id="parcours"
      className="relative overflow-hidden py-20 lg:py-28"
      aria-labelledby="parcours-title"
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[40vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/6 blur-[60px] lg:blur-[110px]"
      />

      <div className="relative mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10">
        <h2
          id="parcours-title"
          className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          Comment ça se passe.
        </h2>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-dim">
          Rien ne se paie sur ce site. Pas de panier, pas de bouton
          d&apos;achat : vous ne réglez quoi que ce soit qu&apos;après avoir
          reçu un devis écrit et l&apos;avoir signé.
        </p>

        {/*  Le rail vit dans le flux, derrière la liste : une seule
            colonne, du premier point au dernier. */}
        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute bottom-0 left-[15px] top-0 w-px bg-white/10 sm:left-[19px]"
          >
            {/*  `scaleY` plutôt qu'une hauteur : le compositeur suffit,
                aucune mise en page n'est recalculée à chaque étape. */}
            <div
              className="h-full w-px origin-top bg-gradient-to-b from-glow via-volt to-viole transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: `scaleY(${progression})` }}
            />
          </div>

          {/*  L'écart n'est pas décoratif : tassées, les six étapes
              tenaient dans une seule hauteur d'écran et la bande
              d'activation les traversait toutes d'un coup — le rail se
              remplissait en un geste, sans aucune sensation de
              cheminement. Espacées, elles s'allument l'une après
              l'autre. */}
          <ol className="flex flex-col gap-14 sm:gap-16 lg:gap-20">
            {PARCOURS.map((etape, i) => {
              const vue = !anime || vues.has(i);
              const estActive = anime && i === active;

              return (
                <li
                  key={etape.step}
                  ref={(n) => {
                    etapes.current[i] = n;
                  }}
                  aria-current={estActive ? "step" : undefined}
                  className={`relative flex gap-5 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none sm:gap-6 ${
                    vue ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  {/*  La pastille : creuse tant qu'on n'y est pas,
                      pleine et auréolée quand on la traverse. */}
                  <span
                    aria-hidden
                    className={`relative z-10 mt-1 grid size-8 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-500 motion-reduce:transition-none sm:size-10 sm:text-xs ${
                      estActive
                        ? "border-volt bg-volt text-white shadow-[0_0_0_6px_rgba(46,99,255,0.15)]"
                        : vue
                          ? "border-white/25 bg-night-900 text-ink-dim"
                          : "border-white/10 bg-night-900 text-ink-faint"
                    }`}
                  >
                    {etape.step}
                  </span>

                  <div className="min-w-0 pt-0.5 sm:pt-1.5">
                    <h3
                      className={`text-base font-semibold transition-colors duration-500 motion-reduce:transition-none sm:text-lg ${
                        estActive ? "text-glow" : "text-ink"
                      }`}
                    >
                      {etape.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">
                      {etape.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-14 border-t border-white/8 pt-8">
          <Link
            href="/demarrer"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-volt px-7 text-base font-semibold text-white transition-colors duration-300 hover:bg-volt-deep"
          >
            Commencer par le formulaire
            <ArrowRightIcon size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
