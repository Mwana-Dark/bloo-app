"use client";

import { useEffect, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Ne conserve dans le DOM que la variante réellement affichée.       */
/*                                                                    */
/*  Masquer une variante en `display:none` ne coûte rien en peinture,  */
/*  mais elle reste dans le DOM : ses nœuds occupent de la mémoire et, */
/*  surtout, ses animations infinies continuent d'exister. Sur un      */
/*  téléphone, dont Safari applique une limite mémoire par onglet au   */
/*  delà de laquelle il tue la page, cette moitié inutile compte.      */
/*                                                                    */
/*  Le rendu serveur, lui, produit les DEUX variantes : le HTML reste  */
/*  donc identique à ce que React attend au premier rendu client, et   */
/*  aucun désaccord d'hydratation n'est possible. Ce n'est qu'après    */
/*  montage, une fois la requête média évaluée, que la variante        */
/*  inutile est retirée. Les classes `hidden` / `xl:block` posées par  */
/*  l'appelant assurent l'affichage correct pendant cet intervalle.    */
/* ------------------------------------------------------------------ */

export function ViewportSwitch({
  query,
  below,
  atLeast,
}: {
  /** Requête média, ex. « (min-width: 80rem) ». */
  query: string;
  /** Rendu quand la requête n'est PAS satisfaite. */
  below: ReactNode;
  /** Rendu quand elle l'est. */
  atLeast: ReactNode;
}) {
  /* `null` = pas encore évalué : on rend les deux, comme le serveur. */
  const [match, setMatch] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const apply = () => setMatch(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [query]);

  return (
    <>
      {match !== true && below}
      {match !== false && atLeast}
    </>
  );
}
