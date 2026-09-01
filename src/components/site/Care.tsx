import { CheckIcon, WarningCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { CARE, formatCarePrice } from "@/lib/offers";
import { Reveal } from "@/components/motion/Reveal";

/* ------------------------------------------------------------------ */
/*  BLOO CARE.                                                        */
/*                                                                    */
/*  Le nom ne change jamais : ni « socle », ni « abonnement », ni      */
/*  « pack maintenance ». Un client qui lit une facture doit y         */
/*  retrouver exactement le mot vu sur le site.                       */
/*                                                                    */
/*  Trois blocs, dans cet ordre : ce qui est inclus, ce qui ne l'est  */
/*  pas, et à qui appartient le site. Le deuxième bloc est le plus    */
/*  important : c'est celui qu'aucun prestataire n'écrit, et c'est    */
/*  précisément celui que le client craint.                           */
/* ------------------------------------------------------------------ */

export function Care() {
  return (
    <section
      id="bloo-care"
      className="relative overflow-hidden py-24 lg:py-32"
      aria-labelledby="care-title"
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[40vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-viole/8 blur-[60px] lg:blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <h2
              id="care-title"
              className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
            >
              {CARE.name}
            </h2>
            <p className="font-display text-2xl font-bold text-glow">
              {formatCarePrice()}
            </p>
          </div>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-dim sm:text-lg">
            {CARE.tagline}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Ce qui est inclus */}
          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-card border border-white/8 bg-night-900/60 p-7 lg:p-8">
              <h3 className="text-base font-semibold text-ink">
                Ce que {CARE.name} comprend
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {CARE.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-ink"
                  >
                    <CheckIcon
                      size={15}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-volt"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Ce qui n'est pas inclus : dit avant, pas découvert après */}
          <Reveal delay={0.14} className="h-full">
            <div className="h-full rounded-card border border-white/8 bg-night-900/60 p-7 lg:p-8">
              <h3 className="flex items-start gap-2.5 text-base font-semibold text-ink">
                <WarningCircleIcon
                  size={18}
                  aria-hidden
                  className="mt-0.5 shrink-0 text-glow"
                />
                {CARE.excludedTitle}
              </h3>
              <p className="mt-5 text-[0.9rem] leading-relaxed text-ink-dim">
                {CARE.excluded}
              </p>
            </div>
          </Reveal>
        </div>

        {/* La propriété : la question que tout le monde se pose et que
            personne n'ose poser. Elle mérite son propre encadré. */}
        <Reveal delay={0.2}>
          <div className="mt-5 overflow-hidden rounded-card bg-gradient-to-br from-glow/40 via-volt/50 to-viole/40 p-px">
            <div className="rounded-[calc(var(--radius-card)-1px)] bg-night-900 p-7 lg:p-8">
              <p className="font-display text-lg font-bold text-ink sm:text-xl">
                {CARE.ownershipTitle}
              </p>
              <p className="mt-3 max-w-[76ch] text-[0.92rem] leading-relaxed text-ink-dim">
                {CARE.ownership}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
