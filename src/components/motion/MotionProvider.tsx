"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/* prefers-reduced-motion géré au niveau racine : les props `initial`
   restent identiques côté serveur et client (pas de mismatch
   d'hydratation), et Motion neutralise les transforms pour les
   utilisateurs en mouvement réduit. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
