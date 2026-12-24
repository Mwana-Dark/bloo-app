"use client";

import { useEffect, useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";

/* Menu de la page des pubs. */
export const NAV = [
  { href: "/pubs#exemples", label: "Exemples" },
  { href: "/pubs#accroches", label: "Accroches" },
  { href: "/pubs#methode", label: "Méthode" },
  { href: "/pubs#offres", label: "Offres" },
  { href: "/pubs#agences", label: "Agences" },
  { href: "/pubs#faq", label: "FAQ" },
];

/* Menu des pages communes (mentions légales, conditions, erreur 404).
   L'accueil n'est pas une page Next : liens simples, sans le composant Link. */
export const NAV_COMMUNE = [
  { href: "/#taches", label: "Ce que j'automatise" },
  { href: "/#demos", label: "Démos" },
  { href: "/#prix", label: "Prix" },
  { href: "/#questions", label: "Questions" },
  { href: "/pubs", label: "Pubs avec l'IA" },
];

export function Navbar({ pubs = false }: { pubs?: boolean }) {
  const nav = pubs ? NAV : NAV_COMMUNE;
  const action = pubs
    ? { href: "/demarrer?offre=pub-test", court: "Pub test · 190 €", long: "Commander ma Pub test · 190 €" }
    : { href: "/#plan", court: "Mon plan gratuit", long: "Recevoir mon plan gratuit" };
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/8 bg-night-950/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:text-marine"
      >
        Aller au contenu
      </a>
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-6 px-4 sm:h-[72px] sm:px-6 lg:px-10"
      >
        <Logo priority />

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-dim transition-colors hover:bg-white/6 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={action.href}
            className="hidden min-h-[44px] items-center rounded-full bg-sun px-5 text-sm font-bold text-marine shadow-[0_8px_30px_rgba(255,210,63,0.25)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            {action.court}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-11 place-items-center rounded-full border border-white/12 text-ink lg:hidden"
          >
            {open ? <XIcon size={20} /> : <ListIcon size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-mobile" className="h-[calc(100dvh-64px)] overflow-y-auto px-4 pb-10 pt-4 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((l) => (
              <li key={l.href} className="border-b border-white/8">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display flex min-h-[60px] items-center text-2xl font-bold text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={action.href}
            onClick={() => setOpen(false)}
            className="mt-8 flex min-h-[56px] items-center justify-center rounded-full bg-sun text-base font-bold text-marine"
          >
            {action.long}
          </a>
        </div>
      )}
    </header>
  );
}
