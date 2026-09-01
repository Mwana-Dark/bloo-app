/* ------------------------------------------------------------------ */
/*  Tarifs de lancement.                                              */
/*                                                                    */
/*  Un seul interrupteur pour toute la grille. `actif` à false, ou    */
/*  date dépassée : les prix publics reprennent seuls, sans barré et  */
/*  sans badge, partout où ils sont affichés.                         */
/*                                                                    */
/*  La page d'accueil est régénérée périodiquement (`revalidate` dans */
/*  app/page.tsx) : la bascule se fait donc d'elle-même, sans          */
/*  redéploiement.                                                     */
/* ------------------------------------------------------------------ */

export const LANCEMENT = {
  actif: true,
  dateFin: "2026-10-31",
};

/** Libellé affiché dans le badge, ex. « 31 octobre 2026 ». */
export function dateFinLisible(): string {
  return new Date(`${LANCEMENT.dateFin}T12:00:00Z`).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/*  Le dernier jour est inclus : on compare à sa toute fin, en heure
    de Paris (UTC+2 fin octobre), pas à son début. */
export function lancementEnCours(maintenant: Date = new Date()): boolean {
  if (!LANCEMENT.actif) return false;
  return maintenant.getTime() <= new Date(`${LANCEMENT.dateFin}T23:59:59+02:00`).getTime();
}
