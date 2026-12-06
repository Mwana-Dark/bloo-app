import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="contenu" className="relative flex flex-1 items-center overflow-hidden px-4 pb-24 pt-36 sm:px-6">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[50vh] w-[70vw] -translate-x-1/2 rounded-full bg-volt/25 blur-[120px]" />
        <div className="mx-auto max-w-[720px] text-center">
          <p className="font-display text-[clamp(6rem,22vw,12rem)] font-extrabold leading-none text-white/10">404</p>
          <h1 className="font-display -mt-6 text-[clamp(2rem,6vw,3.6rem)] font-extrabold leading-tight text-ink">
            Cette page a été <span className="highlight">scrollée</span> trop vite.
          </h1>
          <p className="mx-auto mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-dim">
            Elle n&apos;existe pas, ou plus. Pas grave : ce que vous cherchez
            est sûrement sur l&apos;accueil.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/" className="inline-flex min-h-[54px] items-center rounded-full bg-sun px-7 font-bold text-marine">
              Revenir à l&apos;accueil
            </Link>
            <Link href="/#exemples" className="inline-flex min-h-[54px] items-center rounded-full border border-white/15 px-7 font-semibold text-ink hover:border-white/35">
              Voir les exemples
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
