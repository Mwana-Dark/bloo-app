"use client";

import { SIGNAL_FORMATS } from "@/lib/offers";
import { useEnter } from "@/lib/use-enter";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

/* Les deux formats de SIGNAL, posés juste sous le prix.

   Ils vivaient dans une section séparée en bas de page, qui répétait
   SIGNAL sans rien ajouter. Ils sont ici, à l'endroit où le prospect
   décide : on ne choisit pas un format en bas d'une page, on le
   choisit en lisant l'offre.

   Deux colonnes de rang égal, séparées par un filet — le statique
   n'est pas une option ajoutée après la vidéo. Aucune boîte : des
   numéros, un libellé, un trait qui se tire, des mots. Le même
   vocabulaire graphique que le périmètre de BLOO CARE. */
export function SignalFormats() {
  const reduce = useReducedMotionSafe();
  const [ref, entre] = useEnter<HTMLDivElement>(0.3);
  /*  `reduce` n'arrive qu'après le premier rendu : on dérive au rendu
      plutôt que de défaire un état dans un effet. Sans animation, tout
      est affiché d'emblée. */
  const anime = !reduce;
  const vu = !anime || entre;

  return (
    <div ref={ref} className="mt-6 border-y border-white/8 py-5">
      {/*  Empilés, jamais côte à côte : la carte SIGNAL fait un tiers de
          la grille, deux colonnes y tomberaient à 200 px et la liste se
          briserait à un mot par ligne. Le rang égal des deux formats
          vient de leur traitement identique — même numéro, même corps,
          même filet — pas de leur position. */}
      <div className="flex flex-col gap-5">
        {SIGNAL_FORMATS.map((f, fi) => (
          <div
            key={f.index}
            className={
              /* Le filet dit « deux directions », pas « une principale
                 et une secondaire ». */
              fi === 1 ? "border-t border-white/8 pt-5" : undefined
            }
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-[0.7rem] text-ink-faint">
                {f.index}
              </span>
              <span className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-glow">
                {f.nom}
              </span>
              <span
                aria-hidden
                className={`h-px flex-1 origin-left bg-gradient-to-r transition-transform duration-700 ease-out motion-reduce:transition-none ${
                  fi === 0 ? "from-volt/70" : "from-viole/70"
                } to-transparent ${vu ? "scale-x-100" : "scale-x-0"}`}
                style={anime ? { transitionDelay: `${fi * 140}ms` } : undefined}
              />
            </div>
            <p className="mt-2.5 text-[0.82rem] leading-relaxed text-ink-dim">
              {f.items.map((item, i) => (
                <span
                  key={item}
                  className={`inline-block transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                    vu ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                  }`}
                  style={
                    anime
                      ? { transitionDelay: `${fi * 140 + 100 + i * 45}ms` }
                      : undefined
                  }
                >
                  {item}
                  {i < f.items.length - 1 && (
                    /*  Marge plutôt qu'espaces : à l'intérieur d'un
                        `inline-block`, l'espace de fin est rogné et le
                        point venait coller au mot suivant. */
                    <span aria-hidden className="px-1.5 text-ink-faint/50">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

