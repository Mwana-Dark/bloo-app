"use client";

import { setConsent, useConsent } from "@/lib/consent";
import { CALCOM_URL } from "@/lib/funnel";
import type { ReactNode } from "react";

/* Le calendrier Cal.com dépose des cookies tiers : il n'est chargé
   qu'avec l'accord du visiteur. Sans accord, un lien direct reste
   toujours disponible. */
export function CalendarGate({ children }: { children: ReactNode }) {
  const consent = useConsent();
  if (consent === "ok") return <>{children}</>;
  return (
    <div className="p-6 text-center sm:p-10">
      <p className="mx-auto max-w-[46ch] text-sm leading-relaxed text-slate-600">
        Le calendrier est fourni par Cal.com, qui dépose ses propres cookies.
        Il ne s&apos;affiche qu&apos;avec votre accord.
      </p>
      <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => setConsent("ok")}
          className="min-h-[48px] rounded-full bg-volt px-6 text-sm font-semibold text-white hover:bg-volt-deep"
        >
          Afficher le calendrier
        </button>
        <a
          href={CALCOM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-volt-deep underline underline-offset-4"
        >
          Ouvrir Cal.com dans un nouvel onglet
        </a>
      </div>
    </div>
  );
}
