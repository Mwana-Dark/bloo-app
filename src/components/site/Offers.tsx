import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA_LABEL } from "@/lib/data";
import { dateFinLisible, lancementEnCours } from "@/config/lancement";
import {
  COMMITMENTS,
  PRIMARY_OFFERS,
  QUOTE_REQUIRED,
  SECONDARY_OFFERS,
  SIGNAL_FORMATS,
  SIGNAL_PRODUCTION,
  CARE,
  formatCarePrice,
  formatOfferPrice,
  formatPrice,
  formatTierPrice,
  ondeDeChocEconomie,
  showsStruckPrice,
  tierShowsStruckPrice,
  type Offer,
  type OfferTier,
} from "@/lib/offers";
import { Reveal } from "@/components/motion/Reveal";

/* Triptyque asymétrique : deux offres socles, une offre dominante.
   ONDE DE CHOC est plus large, cadrée d'un dégradé aux couleurs du
   logo et porte le seul bouton de la section.

   Aucun prix n'est écrit ici : tout vient de `lib/offers`, et
   l'affichage du barré comme du badge dépend de `config/lancement`.

   Aucun bouton d'achat : tous les liens mènent au formulaire. */

/* Le prix public reste visible, barré, tant que le lancement court :
   un tarif promotionnel sans référence n'a pas de sens, et l'annoncer
   ainsi est ce que le droit de la consommation attend. */
function Price({ offer, large = false }: { offer: Offer; large?: boolean }) {
  const strike = showsStruckPrice(offer);
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {strike && offer.publicPrice !== null && (
        <span className="text-base text-ink-faint line-through decoration-ink-faint/60">
          {formatPrice(offer.publicPrice)}
        </span>
      )}
      <span
        className={`font-display font-bold text-ink ${
          large ? "text-3xl lg:text-4xl" : "text-2xl"
        }`}
      >
        {formatOfferPrice(offer)}
      </span>
    </p>
  );
}

/* Badge de lancement : la date, rien d'autre. Aucun compteur de places,
   aucune urgence fabriquée. Il disparaît de lui-même à l'échéance. */
function LaunchBadge() {
  if (!lancementEnCours()) return null;
  return (
    <span className="inline-flex items-center rounded-full border border-glow/35 bg-glow/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-glow">
      Tarif de lancement — jusqu&apos;au {dateFinLisible()}
    </span>
  );
}

/* BLOO CARE est indissociable des offres de site : le dire sur la
   carte, pas dans une note de bas de page. */
function CareRequirement() {
  return (
    <p className="mt-4 rounded-xl border border-white/10 bg-night-800/60 px-4 py-3 text-[0.82rem] leading-relaxed text-ink-dim">
      <span className="font-semibold text-ink">{CARE.name}</span> inclus et
      obligatoire : {formatCarePrice()}, engagement 12 mois.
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

/* Pied de la carte SIGNAL : ce qu'on produit, et comment.

   Deux lignes discrètes, volontairement sous les paliers. Elles
   occupaient auparavant deux sous-sections numérotées en tête de carte,
   ce qui superposait deux axes de lecture — le format et le volume — et
   obligeait à croiser deux grilles pour comprendre ce qu'on achète.
   Un seul axe subsiste au-dessus : le volume. Le format n'est plus une
   décision d'achat, c'est une précision. */
function SignalFooter() {
  return (
    <div className="mt-6 flex flex-col gap-2.5 border-t border-white/8 pt-5">
      <p className="text-[0.8rem] leading-relaxed text-ink-faint">
        <span className="text-ink-dim">Formats :</span>{" "}
        {SIGNAL_FORMATS.join(" · ")}.
      </p>
      <p className="text-[0.8rem] leading-relaxed text-ink-faint">
        {SIGNAL_PRODUCTION}
      </p>
    </div>
  );
}

/* Les trois paliers de SIGNAL, chacun avec son volume chiffré et son
   mode de facturation. Un palier ponctuel et deux abonnements : la
   distinction doit se lire sans effort.

   Plus de boîtes : une carte qui contient trois cartes, c'est la
   hiérarchie qui s'effondre. Un simple filet suffit à séparer les
   paliers, et le prix cadré à droite fait la colonne. */
function TierList({ tiers }: { tiers: OfferTier[] }) {
  return (
    <ul className="mt-6 flex flex-col">
      {tiers
        .filter((t) => t.isEnabled)
        .map((tier) => (
          <li
            key={tier.id}
            className="border-b border-white/8 py-4 first:pt-0 last:border-b-0 last:pb-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="text-[0.82rem] font-semibold uppercase tracking-[0.1em] text-glow">
                {tier.name}
              </span>
              <span className="flex items-baseline gap-2">
                {tierShowsStruckPrice(tier) && (
                  <span className="text-xs text-ink-faint line-through">
                    {formatPrice(tier.publicPrice)}
                  </span>
                )}
                <span className="font-display text-base font-bold text-ink">
                  {formatTierPrice(tier)}
                </span>
              </span>
            </div>
            {/*  Le volume figure déjà dans le nom du palier : on ne le
                répète que s'il y ajoute quelque chose — pour START, la
                précision « vidéo ou statique ». */}
            <p className="mt-1.5 text-[0.82rem] leading-snug text-ink-dim">
              {!tier.name.includes(tier.volume) && `${tier.volume} · `}
              {tier.description}
            </p>
            {(tier.commitment || tier.note) && (
              <p className="mt-1.5 text-[0.76rem] leading-snug text-ink-faint">
                {[tier.commitment, tier.note].filter(Boolean).join(" · ")}
              </p>
            )}
          </li>
        ))}
    </ul>
  );
}

export function Offers() {
  const standard = PRIMARY_OFFERS.filter((o) => !o.isHighlighted);
  const featured = PRIMARY_OFFERS.find((o) => o.isHighlighted);
  const economie = ondeDeChocEconomie();
  const audit = SECONDARY_OFFERS.find((o) => o.id === "bloo-audit");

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
            Rien ne se paie en ligne : chaque parcours passe par un devis.
          </p>
          {lancementEnCours() && (
            <div className="mt-6">
              <LaunchBadge />
            </div>
          )}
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
                {/*  Pas de prix de tête quand l'offre a des paliers : il
                    reprenait celui du premier et laissait croire à deux
                    offres différentes sur la même carte. Le prix vit
                    dans le palier, une seule fois. */}
                {!offer.tiers && (
                  <div className="mt-5">
                    <Price offer={offer} />
                  </div>
                )}
                {offer.requiresCare && <CareRequirement />}
                <p className="mt-5 text-base font-medium text-ink">{offer.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">
                  {offer.description}
                </p>
                {offer.tiers ? (
                  <>
                    <TierList tiers={offer.tiers} />
                    <SignalFooter />
                  </>
                ) : (
                  <FeatureList items={offer.features} dense={offer.features.length > 8} />
                )}
                {/* Le bénéfice suit la liste au lieu d'être poussé en pied :
                    les offres n'ont pas le même nombre de lignes, un
                    `mt-auto` creuserait un vide au milieu des plus courtes. */}
                <p className="mt-7 text-sm text-ink-dim">{offer.benefit}</p>
                {/* Le clic transmet l'offre : le tunnel s'ouvre avec le
                    besoin correspondant déjà coché. Aucun paiement. */}
                <Link
                  href={{ pathname: "/demarrer", query: { offre: offer.id } }}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/14 px-6 text-sm font-semibold text-ink transition-colors duration-300 hover:border-glow/50 hover:text-glow"
                >
                  Discuter de {offer.name}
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
                    {/* L'écart est calculé depuis les deux montants, jamais
                        écrit à la main : il ne peut pas devenir faux. */}
                    {economie !== null && showsStruckPrice(featured) && (
                      <p className="mt-2 text-sm font-medium text-glow">
                        {formatPrice(economie)} de moins que les deux offres
                        séparément.
                      </p>
                    )}
                    {featured.requiresCare && <CareRequirement />}
                    <p className="mt-5 text-lg font-medium text-ink">{featured.tagline}</p>
                    <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-dim lg:text-base">
                      {featured.description}
                    </p>
                    <FeatureList items={featured.features} />
                  </div>
                  {/*  `mt-auto` collait le pied au bas de la carte pour
                      aligner les boutons entre colonnes. Depuis que
                      SIGNAL porte ses deux formats, il est nettement
                      plus haut : l'alignement creusait un vide de
                      plusieurs centaines de pixels au milieu de l'offre
                      recommandée. Le pied suit désormais son contenu. */}
                  <div className="relative mt-12">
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

        {/* BLOO AUDIT : mentionné, jamais mis en avant. Ce n'est pas une
            porte d'entrée, et la page ne doit pas le laisser croire. */}
        {audit && (
          <Reveal delay={0.12}>
            <p className="mx-auto mt-4 max-w-[76ch] text-center text-sm leading-relaxed text-ink-faint">
              Vous hésitez encore ?{" "}
              <Link
                href={{ pathname: "/demarrer", query: { offre: audit.id } }}
                className="text-ink-dim underline decoration-white/20 underline-offset-4 transition-colors hover:text-ink"
              >
                {audit.name} — {audit.subtitle.toLowerCase()},{" "}
                {formatOfferPrice(audit)}
              </Link>
              . Un état des lieux écrit, sans engagement.
            </p>
          </Reveal>
        )}

        {/* Nos engagements : uniquement des faits vérifiables */}
        <Reveal delay={0.15}>
          <div className="mt-16 border-t border-white/8 pt-12 lg:mt-20">
            <h3 className="font-display text-center text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Nos engagements
            </h3>
            <ul className="mx-auto mt-10 grid max-w-[1100px] grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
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
