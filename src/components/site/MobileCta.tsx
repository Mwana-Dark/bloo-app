"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Barre d'action collée en bas, sur téléphone seulement, une fois le
   hero dépassé : le bouton reste à portée du pouce. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 900;
      setShow(window.scrollY > 700 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night-950/90 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        href="/demarrer?offre=pub-test"
        tabIndex={show ? 0 : -1}
        className="flex min-h-[52px] items-center justify-center rounded-full bg-sun text-base font-bold text-marine"
      >
        Commander ma Pub test · 290 €
      </Link>
    </div>
  );
}
