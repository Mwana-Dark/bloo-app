import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { OFFERS, agencyPrice, formatPrice } from "@/lib/offers";

const POINTS = [
  { t: "Livrables sans signature BLOO", d: "Vos clients voient votre travail, pas le nôtre." },
  { t: "Aperçus neutres", d: "Filigrane « APERÇU », sans notre nom, pour montrer le travail avant paiement." },
  { t: "Jamais dans notre portfolio", d: "Sauf accord écrit de votre part." },
  { t: "Votre prix de revente", d: "Vous facturez votre client au prix que vous voulez." },
];

export function Agencies() {
  const subs = OFFERS.filter((o) => o.period);
  return (
    <section id="agences" aria-labelledby="agences-titre" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Agences et media buyers</p>
            <h2 id="agences-titre" className="font-display mt-4 text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[0.98] text-ink">
              Vendez nos pubs <span className="highlight">sous votre nom</span>.
            </h2>
            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-ink-dim">
              Vous gérez les campagnes, on fabrique les créas. En marque
              blanche, avec 25 % de remise sur les abonnements.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {subs.map((o) => (
                <div key={o.id} className="rounded-2xl border border-white/12 bg-white/5 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">{o.name}</p>
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold text-sun">{formatPrice(agencyPrice(o.price))}</span>
                    <span className="text-sm text-ink-faint line-through">{formatPrice(o.price)}</span>
                    <span className="text-sm text-ink-dim">/ mois</span>
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/demarrer?offre=agences"
              className="group mt-9 inline-flex min-h-[56px] items-center gap-2 rounded-full bg-sun px-7 font-bold text-marine transition-transform hover:-translate-y-0.5"
            >
              Devenir agence partenaire
              <ArrowRightIcon size={18} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.07}>
                <div className="h-full rounded-card border border-white/10 bg-gradient-to-br from-night-800 to-night-900 p-6">
                  <span aria-hidden className="inline-block size-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-sun" />
                  <h3 className="font-display mt-4 text-lg font-bold text-ink">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
