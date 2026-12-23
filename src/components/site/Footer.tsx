"use client";

import Link from "next/link";
import { CONTACT_EMAIL, LEGAL } from "@/lib/data";
import { openCookieSettings } from "@/lib/consent";
import { Logo } from "./Logo";
import { NAV, NAV_COMMUNE } from "./Navbar";

const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/conditions-generales-de-vente", label: "Conditions générales de vente" },
  { href: "/conditions-pubs", label: "Conditions des pubs" },
  { href: "/conditions-generales-utilisation", label: "Conditions d'utilisation" },
  { href: "/politique-de-confidentialite", label: "Confidentialité (RGPD)" },
];

export function Footer({ pubs = false }: { pubs?: boolean }) {
  return (
    <footer className="relative border-t border-white/8 bg-night-950">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <Logo />
          <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-ink-dim">
            {pubs
              ? "Pubs vidéo et images faites avec l'IA, pour les marques qui vendent sur Meta, TikTok et Instagram."
              : "Si c'est répétitif, je l'automatise. Pour les petites entreprises, avec vos outils."}
          </p>
          <a
            href={pubs ? "/demarrer?offre=pub-test" : "/#plan"}
            className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-sun px-5 text-sm font-bold text-marine"
          >
            {pubs ? "Commander ma Pub test" : "Recevoir mon plan gratuit"}
          </a>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">{pubs ? "Les pubs" : "Le site"}</p>
          <ul className="mt-4 flex flex-col gap-1">
            {(pubs ? [{ href: "/", label: "Automatisation" }, ...NAV] : NAV_COMMUNE).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-[36px] items-center text-sm text-ink-dim hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">Légal</p>
          <ul className="mt-4 flex flex-col gap-1">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-[36px] items-center text-sm text-ink-dim hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={openCookieSettings}
                className="inline-flex min-h-[36px] items-center text-left text-sm text-ink-dim hover:text-ink"
              >
                Gérer les cookies
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">Contact</p>
          <ul className="mt-4 flex flex-col gap-1 text-sm text-ink-dim">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-[36px] items-center hover:text-ink">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="min-h-[36px] pt-2">Réponse du lundi au vendredi</li>
            <li className="min-h-[36px] pt-2">Studio basé à Istres (13), clients partout en France</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-2 px-4 py-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} {LEGAL.brand}. Tous droits réservés.</p>
          <p>
            {LEGAL.exploitant} EI · SIREN {LEGAL.siren} · {LEGAL.tva}
          </p>
        </div>
      </div>
    </footer>
  );
}
