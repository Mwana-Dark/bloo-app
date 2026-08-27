"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ListIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, CTA_LABEL, NAV_LINKS } from "@/lib/data";
import { EASE } from "@/components/motion/Reveal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-4 transition-all duration-500 sm:px-6 lg:h-[72px] lg:px-10 ${
          scrolled && !open
            ? "mt-3 max-w-[1200px] rounded-full border border-white/8 bg-night-900/80 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:h-16"
            : "border border-transparent"
        }`}
      >
        {/* Lockup officiel : le wordmark BLOO fait partie de l'asset,
            il n'est jamais recomposé en texte. */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="BLOO, retour à l'accueil"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/bloo-logo.png"
            alt="BLOO"
            width={1669}
            height={565}
            priority
            sizes="120px"
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              className="text-sm text-ink-dim transition-colors duration-300 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hidden items-center rounded-full bg-volt px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-volt-deep active:translate-y-px lg:inline-flex"
          >
            {CTA_LABEL}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-ink lg:hidden"
          >
            {open ? <XIcon size={20} /> : <ListIcon size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 top-16 z-40 flex flex-col justify-between bg-night-950/97 px-6 pb-10 pt-8 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={`/${link.href}`}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: EASE }}
                  className="font-display border-b border-white/6 py-5 text-3xl font-bold text-ink"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-volt px-6 py-4 text-base font-semibold text-white"
            >
              {CTA_LABEL}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
