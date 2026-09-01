"use client";

import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Entrée dans le viewport, en un seul observateur.                  */
/*                                                                    */
/*  Une composition qui s'anime en séquence n'a pas besoin d'un       */
/*  observateur par élément : un seul suffit pour la section, et le   */
/*  décalage entre les éléments se joue en CSS, avec des              */
/*  `transition-delay`. Le navigateur n'a alors qu'une seule cible à  */
/*  surveiller, et le compositeur fait le reste.                      */
/*                                                                    */
/*  Sens unique : une section entrée le reste. Remonter ne rejoue     */
/*  pas l'animation — un effet qui se redéclenche à chaque passage    */
/*  cesse très vite d'être élégant.                                   */
/* ------------------------------------------------------------------ */

export function useEnter<T extends HTMLElement>(seuil = 0.2) {
  const ref = useRef<T>(null);
  const [entre, setEntre] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /*  Déjà à l'écran à l'hydratation : rien à animer, on affiche.
        Même principe que Reveal — le HTML du serveur part visible, on
        n'arme que ce qui se trouve sous la ligne de flottaison. */
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      setEntre(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEntre(true);
          io.disconnect();
        }
      },
      { threshold: seuil },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seuil]);

  return [ref, entre] as const;
}
