import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { EXAMPLES } from "@/lib/offers";

export function Examples() {
  return (
    <section id="exemples" aria-labelledby="exemples-titre" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(43,75,255,0.22),transparent_65%)]" />
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Exemples</p>
              <h2 id="exemples-titre" className="font-display mt-4 max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[0.98] text-ink">
                8 pubs. <span className="highlight">8 angles</span> différents.
              </h2>
            </div>
            <p className="max-w-[44ch] text-base leading-relaxed text-ink-dim lg:text-right">
              Luxe, chiffre choc, problème et solution, format Story… Une même
              marque n&apos;a pas besoin d&apos;une pub : elle a besoin de
              plusieurs angles à tester.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-4">
          {EXAMPLES.map((ex, i) => (
            <Reveal key={ex.src} delay={(i % 4) * 0.06} className="mb-3 break-inside-avoid sm:mb-5">
              <figure className="group">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-night-800 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                  <Image
                    src={ex.src}
                    alt={ex.alt}
                    width={ex.width}
                    height={ex.height}
                    sizes="(min-width: 1024px) 300px, 50vw"
                    className="block w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-sun px-2.5 py-1 text-[11px] font-bold text-marine sm:left-3 sm:top-3 sm:text-xs">
                    {ex.angle}
                  </span>
                </div>
                <figcaption className="mt-3 px-1">
                  <p className="text-sm font-semibold text-ink">{ex.product}</p>
                  <p className="mt-1 hidden text-sm leading-relaxed text-ink-dim sm:block">{ex.why}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-sm text-ink-faint">
          Exemples réalisés par BLOO avec l&apos;IA sur des produits et des
          marques inventés. Vos pubs ne sont jamais montrées sans votre accord
          écrit.
        </p>

        {/* Vidéos : bientôt */}
        <Reveal>
          <div className="mt-16 grid items-center gap-10 rounded-[2rem] border border-white/10 bg-night-900/80 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-sun/40 bg-sun/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sun">
                Bientôt
              </p>
              <h3 className="font-display mt-5 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                Les exemples vidéo arrivent.
              </h3>
              <p className="mt-4 max-w-[46ch] leading-relaxed text-ink-dim">
                On prépare nos démos vidéo de 15 secondes. Le plus parlant
                reste de voir ce que ça donne sur votre produit : c&apos;est
                exactement ce que fait la Pub test.
              </p>
              <Link
                href="/demarrer?offre=pub-test"
                className="group mt-7 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-sun px-6 font-bold text-marine transition-transform hover:-translate-y-0.5"
              >
                Tester sur mon produit · 290 €
                <ArrowRightIcon size={18} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4" aria-hidden>
              {["Accroche A", "Accroche B", "Accroche C"].map((t, i) => (
                <div
                  key={t}
                  className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-night-700 to-night-900"
                >
                  <div
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    style={{ animation: `shimmer 2.6s ease-in-out ${i * 0.4}s infinite` }}
                  />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid size-12 place-items-center rounded-full bg-sun sm:size-14" style={{ animation: `play-pulse 2.4s ease-in-out ${i * 0.3}s infinite` }}>
                      <span className="ml-1 inline-block size-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-marine" />
                    </span>
                  </div>
                  <span className="absolute inset-x-2 bottom-3 text-center text-[11px] font-semibold text-ink-dim sm:text-xs">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
