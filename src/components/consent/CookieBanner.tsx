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
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[560px] rounded-2xl border border-white/12 bg-night-900/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md sm:bottom-5 sm:p-5"
    >
      <p id="cookie-title" className="font-display text-base font-bold text-ink">
        Cookies : on fait simple.
      </p>
      <p className="mt-1.5 text-[13px] leading-snug text-ink-dim sm:mt-2 sm:text-sm sm:leading-relaxed">
        Ce site ne vous piste pas : aucun cookie de mesure ni de publicité.
        Seul notre calendrier de rendez-vous (Cal.com) en dépose, si vous
        l&apos;affichez. Vous choisissez.{" "}
        <Link href="/politique-de-confidentialite#cookies" className="underline underline-offset-4 hover:text-ink">
          En savoir plus
        </Link>
      </p>
      <div className="mt-3 flex gap-3 sm:mt-4">
        <button
          type="button"
          onClick={() => choose("non")}
          className="min-h-[44px] flex-1 rounded-full border border-white/20 px-4 text-sm font-semibold text-ink transition-colors hover:border-white/40"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose("ok")}
          className="min-h-[44px] flex-1 rounded-full bg-sun px-4 text-sm font-bold text-marine transition-transform hover:-translate-y-0.5"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}
