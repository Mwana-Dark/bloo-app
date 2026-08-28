import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA_LABEL } from "@/lib/data";
import {
  COMMITMENTS,
  PRIMARY_OFFERS,
  QUOTE_REQUIRED,
  formatStartingPrice,
  type Offer,
} from "@/lib/offers";
import { Reveal } from "@/components/motion/Reveal";

/* Triptyque asymétrique : deux offres socles, une offre dominante.
   ONDE DE CHOC est plus large, cadrée d'un dégradé aux couleurs du
   logo et porte le seul bouton de la section.

   Aucun prix n'est écrit ici : tout vient de `lib/offers`. */

/* Le prix est un plancher, jamais un forfait : la mention « à partir
   de » et le rappel du devis restent solidaires du montant. */
function Price({ offer, large = false }: { offer: Offer; large?: boolean }) {
  return (
    <p
      className={`font-display font-bold text-ink ${
        large ? "text-2xl lg:text-3xl" : "text-xl"
      }`}
    >
      {formatStartingPrice(offer)}
    </p>
  );
}

function FeatureList({ items, dense }: { items: string[]; dense?: boolean }) {
  return (
    <ul className={`mt-6 flex flex-col ${dense ? "gap-2" : "gap-2.5"}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-ink"
        >
          <CheckIcon size={15} aria-hidden className="mt-0.5 shrink-0 text-volt" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Offers() {
  const standard = PRIMARY_OFFERS.filter((o) => !o.isHighlighted);
  const featured = PRIMARY_OFFERS.find((o) => o.isHighlighted);

  return (
    <section id="offres" className="relative py-24 lg:py-36" aria-labelledby="offres-title">
      {/* Halo discret pour marquer le cœur commercial de la page */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[40vh] w-[70vw] -translate-x-1/2 rounded-full bg-volt/8 blur-[60px] lg:blur-[140px]"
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
            Les montants indiqués sont des prix de départ.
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
                  {offer.subtitle}
                </p>
                <div className="mt-5">
                  <Price offer={offer} />
                </div>
                <p className="mt-5 text-base font-medium text-ink">{offer.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                  {offer.description}
                </p>
                <FeatureList items={offer.features} dense={offer.features.length > 8} />
                {/* Le bénéfice suit la liste au lieu d'être poussé en pied :
                    les offres n'ont pas le même nombre de lignes, un
                    `mt-auto` creuserait un vide au milieu des plus courtes. */}
                <p className="mt-7 text-sm text-ink-dim">{offer.benefit}</p>
                {/* Le clic transmet l'offre : le tunnel s'ouvre avec le
                    besoin correspondant déjà coché. */}
                <Link
                  href={{ pathname: "/demarrer", query: { offre: offer.id } }}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/14 px-6 text-sm font-semibold text-ink transition-colors duration-300 hover:border-glow/50 hover:text-glow"
                >
                  Choisir {offer.name}
                </Link>
              </article>
            </Reveal>
          ))}

          {/* L'offre recommandée : plus large, plus haute en présence */}
          {featured && (
            <Reveal delay={0.2} className="h-full">
              <article className="relative h-full overflow-hidden rounded-card bg-gradient-to-br from-glow/50 via-volt/60 to-viole/50 p-px shadow-[0_24px_80px_rgba(0,56,208,0.3)]">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-night-900 p-7 lg:p-9">
                  <div
                    aria-hidden
                    className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-volt/18 blur-[60px] lg:blur-[80px]"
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
                      {featured.subtitle}
                    </p>
                    <div className="mt-5">
                      <Price offer={featured} large />
                    </div>
                    <p className="mt-5 text-lg font-medium text-ink">{featured.tagline}</p>
                    <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-dim lg:text-base">
                      {featured.description}
                    </p>
                    <FeatureList items={featured.features} />
                  </div>
                  <div className="relative mt-auto pt-9">
                    <p className="text-sm text-ink-dim">{featured.benefit}</p>
                    <div className="mt-5">
                      <Link
                        href={{ pathname: "/demarrer", query: { offre: featured.id } }}
                        className="inline-flex min-h-[48px] items-center rounded-full bg-volt px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-volt-deep active:translate-y-px"
                      >
                        {CTA_LABEL}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}
        </div>

        {/* Le périmètre, annoncé plutôt que découvert en cours de route */}
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-[76ch] text-center text-sm leading-relaxed text-ink-faint">
            Le prix final dépend de la complexité, du nombre de pages et des
            fonctionnalités : {QUOTE_REQUIRED.slice(0, -1).join(", ")} ou{" "}
            {QUOTE_REQUIRED.at(-1)} font l&apos;objet d&apos;un devis personnalisé.
          </p>
        </Reveal>

        {/* Nos engagements : uniquement des faits vérifiables */}
        <Reveal delay={0.15}>
          <div className="mt-16 border-t border-white/8 pt-12 lg:mt-20">
            <h3 className="font-display text-center text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Nos engagements
            </h3>
            <ul className="mx-auto mt-10 grid max-w-[1100px] grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENTS.map((c) => (
                <li key={c.title}>
                  <span aria-hidden className="block h-px w-8 bg-volt" />
                  <h4 className="mt-4 text-base font-semibold text-ink">{c.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
