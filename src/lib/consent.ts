"use client";

import { useSyncExternalStore } from "react";

/* ------------------------------------------------------------------ */
/*  Consentement aux cookies tiers.                                   */
/*                                                                    */
/*  Le site lui-même ne dépose aucun cookie de mesure ni de publicité. */
/*  Seul le calendrier de rendez-vous (Cal.com), proposé après l'envoi */
/*  du formulaire, dépose ses propres cookies : il ne se charge        */
/*  qu'après « Accepter ». Le choix est gardé dans le navigateur       */
/*  (localStorage), modifiable à tout moment depuis le pied de page.   */
/* ------------------------------------------------------------------ */

export type Consent = "ok" | "non" | null;

const KEY = "bloo-cookies";
const CHANGE = "bloo-cookies-change";
export const OPEN_EVENT = "bloo-cookies-open";

function read(): Consent {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "ok" || v === "non" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(value: "ok" | "non") {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* navigation privée stricte : le choix vaut pour la page */
  }
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE, cb);
    window.removeEventListener("storage", cb);
  };
}

/** `undefined` pendant le rendu serveur, puis le choix enregistré. */
export function useConsent(): Consent | undefined {
  return useSyncExternalStore<Consent | undefined>(subscribe, read, () => undefined);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
