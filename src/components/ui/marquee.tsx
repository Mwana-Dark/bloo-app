import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Marquee — défilement continu, horizontal ou vertical.             */
/*                                                                    */
/*  Le contenu est répété `repeat` fois côte à côte, et chaque copie  */
/*  se translate de sa propre largeur (ou hauteur) plus l'écart. Quand */
/*  la copie 1 sort du cadre, la copie 2 occupe exactement sa place : */
/*  la boucle est invisible tant que le contenu répété dépasse la     */
/*  taille du conteneur.                                              */
/*                                                                    */
/*  Aucune dépendance : ni shadcn, ni clsx. Le composant suit la      */
/*  convention du reste du projet (gabarits de chaînes).              */
/* ------------------------------------------------------------------ */

type MarqueeProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  children: ReactNode;
  /** Inverse le sens de défilement. */
  reverse?: boolean;
  /** Suspend l'animation au survol (sans effet sur écran tactile). */
  pauseOnHover?: boolean;
  /** Défile de haut en bas plutôt que de gauche à droite. */
  vertical?: boolean;
  /** Nombre de copies du contenu. Doit suffire à remplir le cadre. */
  repeat?: number;
  /** Durée d'un cycle, ex. « 48s ». */
  duration?: string;
  /** Écart entre les éléments, ex. « 1.25rem ». */
  gap?: string;
  /** Étiquette du groupe pour les technologies d'assistance. */
  ariaLabel?: string;
};

export function Marquee({
  className = "",
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  duration = "40s",
  gap = "1rem",
  ariaLabel,
  style,
  ...props
}: MarqueeProps) {
  const axis = vertical ? "flex-col" : "flex-row";

  /* Durée et écart voyagent par le style inline, jamais par une classe
     utilitaire. Deux classes `[--duration:…]` concurrentes ont la même
     spécificité : c'est alors l'ordre de la feuille générée qui
     tranche, pas l'ordre d'écriture. Le style inline, lui, gagne
     toujours — chaque piste garde donc sa vitesse. */
  const vars = {
    "--duration": duration,
    "--gap": gap,
    ...style,
  } as CSSProperties;

  /* `motion-reduce:` neutralise l'animation pour qui a demandé moins
     de mouvement, et rend le cadre défilable à la main : le contenu
     reste atteignable au lieu de se figer sur les premiers éléments. */
  const track = [
    "flex shrink-0 justify-around [gap:var(--gap)]",
    axis,
    vertical ? "animate-marquee-vertical" : "animate-marquee",
    "motion-reduce:animate-none",
    pauseOnHover ? "group-hover:[animation-play-state:paused]" : "",
    reverse ? "[animation-direction:reverse]" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      {...props}
      style={vars}
      data-slot="marquee"
      className={`group flex overflow-hidden [gap:var(--gap)] ${axis} motion-reduce:overflow-auto ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      {Array.from({ length: repeat }, (_, i) => (
        /* Seule la première copie est exposée. Sans cela un lecteur
           d'écran énoncerait chaque témoignage autant de fois qu'il y
           a de copies — or le nombre de copies est un détail de mise
           en œuvre, pas une information. */
        <div key={i} className={track} aria-hidden={i > 0 ? true : undefined}>
          {children}
        </div>
      ))}
    </div>
  );
}
