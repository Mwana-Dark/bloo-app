import Link from "next/link";
import { CheckIcon, ArrowRightIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { OFFERS, PAYMENT_TERMS, formatPrice } from "@/lib/offers";

/* Section claire : le seul grand aplat blanc de la page, pour que les
   prix se lisent d'un coup d'œil et tranchent avec le reste. */
export function Offers() {
  return (
    <section id="offres" aria-labelledby="offres-titre" className="relative bg-paper py-24 text-marine sm:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-volt-deep">Offres</p>
            <h2 id="offres-titre" className="font-display mx-auto mt-4 max-w-[18ch] text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[0.98] text-marine">
              Des prix fixes. <span className="highlight">Écrits ici.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-slate-600">
              Pas de devis mystère : vous savez ce que vous payez avant même de
              nous écrire. Commencez petit, passez au mois quand ça vous plaît.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-3">
          {OFFERS.map((o, i) => {
            const dark = o.featured;
            return (
              <Reveal key={o.id} delay={i * 0.08} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-[1.75rem] p-7 sm:p-8 ${
                    dark
                      ? "bg-gradient-to-b from-marine to-[#060d3d] text-white shadow-[0_30px_80px_rgba(11,26,107,0.45)] lg:-translate-y-4"
                      : "border border-slate-200 bg-white text-marine shadow-[0_10px_40px_rgba(11,26,107,0.06)]"
                  }`}
                >
                  {o.badge && (
                    <span
                      className={`absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-bold ${
                        dark ? "bg-sun text-marine" : "bg-volt/10 text-volt-deep"
                      }`}
                    >
                      {o.badge}
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-extrabold">{o.name}</h3>
                  <p className={`mt-2 min-h-[3em] text-sm leading-relaxed ${dark ? "text-white/75" : "text-slate-600"}`}>{o.tagline}</p>

                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{formatPrice(o.price)}</span>
                    <span className={`text-base font-medium ${dark ? "text-white/70" : "text-slate-500"}`}>
                      {o.period ? `/ ${o.period}` : "une fois"}
                    </span>
                  </p>
                  {o.math && <p className={`mt-1 text-sm font-semibold ${dark ? "text-sun" : "text-volt-deep"}`}>{o.math}</p>}

                  <ul className="mt-7 flex flex-col gap-3">
                    {o.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-snug">
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            dark ? "bg-sun text-marine" : "bg-volt text-white"
                          }`}
                        >
                          <CheckIcon size={12} weight="bold" aria-hidden />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className={`mt-7 border-t pt-5 text-sm leading-relaxed ${dark ? "border-white/15 text-white/70" : "border-slate-200 text-slate-500"}`}>
                    {o.commitment}
                  </p>

                  <Link
                    href={`/demarrer?offre=${o.id}`}
                    className={`group mt-6 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full px-6 text-base font-bold transition-transform hover:-translate-y-0.5 ${
                      dark ? "bg-sun text-marine" : "bg-marine text-white"
                    }`}
                  >
                    {o.cta}
                    <ArrowRightIcon size={18} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex gap-5 rounded-[1.75rem] border-2 border-sun bg-white p-7 sm:p-8">
              <ShieldCheckIcon size={40} weight="duotone" className="shrink-0 text-volt-deep" aria-hidden />
              <div>
                <h3 className="font-display text-xl font-extrabold">La garantie Pub test</h3>
                <p className="mt-2 leading-relaxed text-slate-600">
                  Si, après la série de retouches, la deuxième version ne vous
                  convient toujours pas, <strong className="text-marine">vous ne payez pas le solde</strong>.
                  L&apos;acompte (116 €) reste acquis : il couvre le travail
                  engagé, et les fichiers sans filigrane ne sont pas livrés.
                </p>
              </div>
            </div>
            <ul className="flex flex-col justify-center gap-3 rounded-[1.75rem] bg-white p-7 text-sm leading-relaxed text-slate-600 sm:p-8">
              {PAYMENT_TERMS.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-volt" />
                  {t}
                </li>
              ))}
              <li className="flex gap-3">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-volt" />
                <span>
                  Conditions complètes :{" "}
                  <Link href="/conditions-generales-de-vente" className="font-semibold text-volt-deep underline underline-offset-4">
                    conditions générales de vente
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
