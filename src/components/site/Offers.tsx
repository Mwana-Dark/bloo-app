import Image from "next/image";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, CTA_LABEL, OFFERS } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

/* Triptyque asymétrique : deux offres socles, une offre dominante.
   ONDE DE CHOC est plus large, cadrée d'un dégradé aux couleurs du
   logo et porte le seul bouton de la section. */
export function Offers() {
  const standard = OFFERS.filter((o) => !o.featured);
  const featured = OFFERS.find((o) => o.featured)!;

  return (
    <section id="offres" className="relative py-24 lg:py-36" aria-labelledby="offres-title">
      {/* Halo discret pour marquer le cœur commercial de la page */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[40vh] w-[70vw] -translate-x-1/2 rounded-full bg-volt/8 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-glow">Offres</p>
          <h2
            id="offres-title"
            className="font-display mt-4 max-w-[18ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            Choisissez votre niveau de bruit.
          </h2>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            Trois offres, une logique : exister, émettre, tout embarquer.
            Chaque projet est chiffré sur devis, selon votre ambition.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1fr_1.3fr] lg:items-stretch">
          {standard.map((offer, i) => (
            <Reveal key={offer.id} delay={i * 0.1} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-white/8 bg-night-900/60 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-white/16 lg:p-8">
                <span className="font-mono text-sm text-ink-faint">{offer.index}</span>
                <h3 className="font-display mt-3 text-2xl font-extrabold tracking-wide text-ink">
                  {offer.name}
                </h3>
                {/* Ce que contient l'offre, lisible avant la promesse */}
                <p className="mt-2 flex items-center gap-2.5 text-[0.9rem] font-semibold uppercase tracking-[0.16em] text-glow">
                  <span aria-hidden className="h-px w-6 bg-glow/50" />
                  {offer.category}
                </p>
                <p className="mt-4 text-base font-medium text-ink">{offer.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">{offer.description}</p>
                <ul className="mt-6 flex flex-col gap-2.5">
                  {offer.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <CheckIcon size={15} aria-hidden className="mt-1 shrink-0 text-volt" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <p className="text-sm text-ink-dim">{offer.benefit}</p>
                  <p className="font-display mt-4 text-lg font-bold text-ink">{offer.price}</p>
                </div>
              </article>
            </Reveal>
          ))}

          {/* L'offre recommandée : plus large, plus haute en présence */}
          <Reveal delay={0.2} className="h-full">
            <article className="relative h-full overflow-hidden rounded-card bg-gradient-to-br from-glow/50 via-volt/60 to-viole/50 p-px shadow-[0_24px_80px_rgba(0,56,208,0.3)]">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-night-900 p-7 lg:p-9">
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-volt/18 blur-[80px]"
                />
                <Image
                  src="/brand/bloo-mark.png"
                  alt=""
                  width={480}
                  height={549}
                  sizes="176px"
                  className="pointer-events-none absolute -bottom-10 -right-8 w-44 opacity-[0.07]"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-sm text-ink-faint">{featured.index}</span>
                    <span className="rounded-full bg-volt/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-glow">
                      Le choix BLOO
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-3xl font-extrabold tracking-wide text-ink lg:text-4xl">
                    {featured.name}
                  </h3>
                  <p className="mt-2.5 flex items-center gap-2.5 text-[0.95rem] font-semibold uppercase tracking-[0.16em] text-glow">
                    <span aria-hidden className="h-px w-7 bg-glow/60" />
                    {featured.category}
                  </p>
                  <p className="mt-4 text-lg font-medium text-ink">{featured.tagline}</p>
                  <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-dim lg:text-base">
                    {featured.description}
                  </p>
                  <ul className="mt-7 flex flex-col gap-3">
                    {featured.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px] font-medium text-ink">
                        <CheckIcon size={16} aria-hidden className="mt-0.5 shrink-0 text-glow" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative mt-auto pt-9">
                  <p className="text-sm text-ink-dim">{featured.benefit}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-display text-xl font-bold text-ink">{featured.price}</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center rounded-full bg-volt px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-volt-deep active:translate-y-px"
                    >
                      {CTA_LABEL}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
