"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OPEN_EVENT, setConsent, useConsent } from "@/lib/consent";

/* Bannière de cookies : visible tant qu'aucun choix n'est fait, et
   réouvrable depuis « Gérer les cookies » dans le pied de page.
   « Refuser » est aussi visible et aussi simple que « Accepter ». */
export function CookieBanner() {
  const consent = useConsent();
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const open = () => setForced(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (consent === undefined) return null;
  if (consent !== null && !forced) return null;

  const choose = (v: "ok" | "non") => {
    setConsent(v);
    setForced(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-2 bottom-2 z-[60] flex items-center gap-3 rounded-2xl border border-white/12 bg-night-900/95 px-3 py-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:inset-x-auto sm:bottom-5 sm:left-5 sm:block sm:max-w-[340px] sm:p-4"
    >
      <p id="cookie-title" className="sr-only font-display text-base font-bold text-ink sm:not-sr-only">
        Cookies : on fait simple.
      </p>
      <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-dim sm:mt-1.5 sm:text-[13px]">
        Aucun pistage. Seul notre calendrier (Cal.com) dépose des cookies, si
        vous l&apos;affichez.{" "}
        <Link href="/politique-de-confidentialite#cookies" className="underline underline-offset-4 hover:text-ink">
          En savoir plus
        </Link>
      </p>
      <div className="flex shrink-0 gap-2 sm:mt-3">
        <button
          type="button"
          onClick={() => choose("non")}
          className="min-h-[44px] rounded-full border border-white/20 px-3 text-[13px] font-semibold text-ink transition-colors hover:border-white/40 sm:flex-1 sm:px-4"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose("ok")}
          className="min-h-[44px] rounded-full bg-sun px-3 text-[13px] font-bold text-marine transition-transform hover:-translate-y-0.5 sm:flex-1 sm:px-4"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}
