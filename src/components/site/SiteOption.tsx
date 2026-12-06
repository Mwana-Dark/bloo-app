import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";

/* Activité seconde : présente, mais discrète. */
export function SiteOption() {
  return (
    <section aria-labelledby="site-titre" className="pb-24 sm:pb-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-8 rounded-[2rem] border border-white/10 bg-[linear-gradient(120deg,rgba(43,75,255,0.18),rgba(7,13,51,0.6))] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">En option</p>
              <h2 id="site-titre" className="font-display mt-3 max-w-[22ch] text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                Vos pubs amènent des clics. Votre page les garde ?
              </h2>
              <p className="mt-4 max-w-[58ch] leading-relaxed text-ink-dim">
                Si la page d&apos;arrivée freine vos ventes, on peut aussi la
                refaire : page de vente ou site complet, rapide et pensé pour
                le téléphone. Sur devis, à partir de 790 €.
              </p>
            </div>
            <Link
              href="/demarrer?offre=site"
              className="group inline-flex min-h-[54px] shrink-0 items-center gap-2 self-start rounded-full border border-white/20 px-6 font-semibold text-ink transition-colors hover:border-white/40 hover:bg-white/5 lg:self-center"
            >
              Parler de ma page
              <ArrowRightIcon size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
