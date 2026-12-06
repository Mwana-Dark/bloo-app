"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { HOOKS } from "@/lib/offers";

const CYCLE_MS = 3800;

/* Même visuel, trois débuts différents : on montre concrètement ce
   qu'est une « variante ». Défilement automatique, mis en pause dès que
   le visiteur choisit lui-même (ou s'il préfère moins d'animations). */
export function Hooks() {
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  const reduce = useReducedMotion();
  const auto = !manual && !reduce;
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % HOOKS.length), CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [i, auto, visible]);

  const hook = HOOKS[i];

  return (
    <section
      id="accroches"
      ref={ref}
      aria-labelledby="accroches-titre"
      className="relative overflow-hidden bg-gradient-to-b from-volt-deep to-marine py-24 sm:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-volt/50 blur-[120px]" />
      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Le secret des variantes</p>
          <h2 id="accroches-titre" className="font-display mt-4 text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[0.98] text-white">
            1 vidéo. 3 accroches. <span className="highlight">3 chances</span> de retenir.
          </h2>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-white/80">
            Les deux premières secondes décident si on regarde ou si on
            scrolle. Pour chaque vidéo, on écrit trois débuts différents. Vous
            les lancez ensemble, et vos chiffres vous disent lequel retient le
            mieux.
          </p>

          <div role="tablist" aria-label="Choisir une accroche" className="mt-10 flex flex-col gap-3">
            {HOOKS.map((h, n) => {
              const active = n === i;
              return (
                <button
                  key={h.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls="accroche-apercu"
                  onClick={() => {
                    setI(n);
                    setManual(true);
                  }}
                  className={`relative overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors ${
                    active ? "border-sun bg-white/10" : "border-white/15 hover:border-white/35"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`font-display grid size-10 shrink-0 place-items-center rounded-full text-lg font-extrabold ${
                        active ? "bg-sun text-marine" : "bg-white/10 text-white"
                      }`}
                    >
                      {h.id}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/60">{h.type}</span>
                      <span className="mt-0.5 block font-semibold text-white">« {h.lines.join(" ")} »</span>
                    </span>
                  </span>
                  {active && auto && visible && (
                    <span
                      key={`p-${i}`}
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-sun"
                      style={{ animation: `hook-progress ${CYCLE_MS}ms linear both` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-[min(80vw,330px)]">
          <div className="rounded-[2.8rem] bg-gradient-to-b from-white/40 to-white/10 p-[3px] shadow-[0_40px_100px_rgba(4,8,36,0.6)]">
            <div id="accroche-apercu" role="tabpanel" aria-live="polite" className="relative aspect-[9/16] overflow-hidden rounded-[2.65rem]">
              <Image
                src="/pubs/boisson-brut.webp"
                alt="Visuel publicitaire : une canette bleue plongée dans l'eau avec une tranche de citron."
                width={720}
                height={1280}
                sizes="330px"
                className="absolute inset-0 size-full object-cover"
              />
              <div key={hook.id} className="absolute inset-x-0 top-[17%] flex flex-col items-center gap-1.5 px-4 hero-rise">
                {hook.lines.map((l) => (
                  <span key={l} className="rounded-lg bg-white px-3 py-1.5 text-center text-[15px] font-bold leading-tight text-black shadow sm:text-base">
                    {l}
                  </span>
                ))}
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                Variante {hook.id}
              </span>
              <div aria-hidden className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent p-4 pt-16">
                <span className="text-sm font-bold text-white">glou · Sponsorisé</span>
                <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-marine">Acheter</span>
              </div>
            </div>
          </div>
          <p className="mt-5 text-center text-sm text-white/70">Même image, même vidéo : seul le début change.</p>
        </div>
      </div>
    </section>
  );
}
