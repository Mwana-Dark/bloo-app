/* ------------------------------------------------------------------ */
/*  Badge « CONCEPT ».                                                */
/*                                                                    */
/*  Les visuels du portfolio ne sont pas des projets clients : ce     */
/*  sont des créations réalisées pour montrer un niveau d'exécution.  */
/*  Les présenter comme des réalisations serait une pratique          */
/*  commerciale trompeuse. Le badge le dit sur chaque visuel, pas     */
/*  seulement dans le chapô de la section : une image se partage et   */
/*  se regarde hors contexte.                                        */
/*                                                                    */
/*  `aria-hidden` est volontairement absent : l'information compte    */
/*  autant pour un lecteur d'écran que pour l'œil.                    */
/* ------------------------------------------------------------------ */

export function ConceptBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-white/20 bg-night-950/75 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink backdrop-blur-sm ${className}`}
    >
      Concept
    </span>
  );
}
