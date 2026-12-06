import type { ReactNode } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

/* Gabarit commun des pages légales : lecture confortable sur fond nuit.
   Les liens sont soulignés pour rester repérables sans la couleur.
   Les données non confirmées sont matérialisées par <ToComplete>. */
export function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="contenu" className="mx-auto w-full max-w-[820px] flex-1 px-4 pb-24 pt-36 sm:px-6">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm text-ink-faint">Dernière mise à jour : {updated}</p>
        <div className="mt-10 flex flex-col gap-10">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  title,
  children,
  id,
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{title}</h2>
      <div className="mt-4 flex flex-col gap-4 text-[15px] leading-relaxed text-ink-dim">
        {children}
      </div>
    </section>
  );
}

/* Emplacement à compléter : visuellement impossible à confondre avec
   une information officielle. Ne jamais publier le site en production
   tant que des blocs de ce type sont visibles. */
export function ToComplete({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-dashed border-glow/40 bg-volt/8 px-2 py-0.5 font-mono text-[13px] text-glow">
      [À compléter : {children}]
    </span>
  );
}
