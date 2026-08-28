"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

/* Fondu + translation à l'entrée dans le viewport.

   Le rendu serveur est VOLONTAIREMENT sans style : le contenu part
   visible. C'est l'inverse de l'implémentation Motion précédente, qui
   inscrivait `opacity:0` dans le HTML — une quarantaine de blocs
   arrivaient alors invisibles et n'apparaissaient qu'après le
   téléchargement du JavaScript et l'hydratation. Sur un téléphone,
   dont le processeur est plusieurs fois plus lent, cela donnait
   plusieurs secondes de page blanche ; et si le JavaScript échouait,
   la page restait vide pour de bon.

   Le déroulé est donc inversé : on n'arme l'effet qu'après montage, et
   uniquement pour les blocs situés sous la ligne de flottaison — les
   masquer ne peut donc produire aucun clignotement, puisqu'ils ne sont
   pas à l'écran. Un bloc déjà visible le reste, sans animation. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"libre" | "arme" | "entre">("libre");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Déjà à l'écran à l'hydratation : on n'y touche pas. */
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    setPhase("arme");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setPhase("entre");
            if (once) io.disconnect();
          } else if (!once) {
            setPhase("arme");
          }
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const vars = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": `${delay}s`,
  } as CSSProperties;

  const phaseClass =
    phase === "arme" ? "reveal-armed" : phase === "entre" ? "reveal-in" : "";

  return (
    <div
      ref={ref}
      style={vars}
      className={[phaseClass, className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}

export { EASE };
