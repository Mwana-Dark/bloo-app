"use client";

import { useEffect, useState } from "react";

/* Préférence « mouvement réduit », lue sans casser l'hydratation.

   `useReducedMotion` de Motion renvoie `null` au premier rendu, puis la
   vraie valeur. Tant qu'elle ne sert qu'à des gestionnaires d'événements
   ou à des éléments montés après une interaction, c'est sans
   conséquence. Mais dès qu'elle décide d'un `style` ou d'un `initial`
   rendu côté serveur, le serveur écrit une valeur et le client en
   calcule une autre : React constate le désaccord, jette tout le
   sous-arbre et le reconstruit — un coût réel, précisément pour les
   personnes qui ont demandé moins de travail d'affichage.

   Ici la valeur de départ est `false`, identique sur le serveur et au
   premier rendu client ; la vraie préférence n'arrive qu'ensuite, dans
   un effet. Aucun désaccord possible. C'est le même schéma que
   `useCanHover` dans BrokenGlass. */
export function useReducedMotionSafe() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return reduce;
}
