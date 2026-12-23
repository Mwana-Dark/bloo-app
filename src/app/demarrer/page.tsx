import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FunnelForm } from "@/components/funnel/FunnelForm";
import { FUNNEL_COPY, resolveEntry } from "@/lib/funnel";

export const metadata: Metadata = {
  title: "Commander ou nous écrire",
  description:
    "Commandez votre Pub test ou parlez-nous de vos pubs : quatre questions, réponse sous 24 h ouvrées.",
  /* Une page de tunnel n'a pas vocation à être indexée : elle n'apporte
     rien en recherche et diluerait les pages qui, elles, comptent. */
  robots: { index: false, follow: false },
};

type DemarrerProps = {
  searchParams: Promise<{ offre?: string | string[] }>;
};

export default async function DemarrerPage(props: DemarrerProps) {
  /* En Next 16, `searchParams` est asynchrone. Le paramètre est résolu
     ici, côté serveur : le composant client reçoit une amorce déjà
     validée et n'a pas à gérer d'URL. */
  const params = await props.searchParams;
  const raw = params.offre;
  const entry = resolveEntry(Array.isArray(raw) ? raw[0] : raw);

  return (
    <main className="relative min-h-[100dvh] overflow-x-clip pb-24 pt-28 sm:pt-32">
      {/* Champ lumineux repris du reste du site, en retrait */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-1/4 left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-volt/10 blur-[60px] lg:blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Link
          href="/pubs"
          className="inline-flex items-center gap-3"
          aria-label="BLOO, retour aux pubs"
        >
          <Image
            src="/brand-v2/logo-white.png"
            alt="bloo"
            width={458}
            height={178}
            priority
            sizes="110px"
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        {/* L'entête est confiée au formulaire plutôt que rendue ici :
            une fois la demande envoyée, « Quatre questions. Pas une de
            plus. » n'a plus lieu d'être au-dessus de la confirmation.
            Elle reste produite par le serveur — seul son emplacement
            dans l'arbre change. */}
        <div className="mt-14 sm:mt-16">
          <FunnelForm
            entry={entry}
            header={
              <div className="mb-12 sm:mb-14">
                <p className="text-center font-mono text-xs uppercase tracking-[0.22em] text-glow">
                  {FUNNEL_COPY.eyebrow}
                </p>
                <h2 className="font-display mx-auto mt-4 max-w-[16ch] text-center text-3xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-4xl lg:text-5xl">
                  {FUNNEL_COPY.title}
                </h2>
                <p className="mx-auto mt-4 max-w-[46ch] text-center text-base leading-relaxed text-ink-dim">
                  {FUNNEL_COPY.intro}
                </p>
              </div>
            }
          />
        </div>
      </div>
    </main>
  );
}
