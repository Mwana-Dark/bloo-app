import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PARCOURS } from "@/lib/offers";
import { Reveal } from "@/components/motion/Reveal";

/* ------------------------------------------------------------------ */
/*  Comment ça se passe.                                              */
/*                                                                    */
/*  Placée juste sous les prix, cette bande répond à la question qui  */
/*  suit immédiatement la lecture d'un montant : « et concrètement,   */
/*  je fais quoi ? »                                                  */
/*                                                                    */
/*  Elle dit aussi ce qui n'existe pas : aucun paiement sur le site.  */
/*  Pas de panier, pas de bouton d'achat, pas de lien Stripe. Rien    */
/*  n'est dû avant un devis signé. C'est un argument, pas un manque.  */
/* ------------------------------------------------------------------ */

export function Parcours() {
  return (
    <section
      id="parcours"
      className="relative overflow-hidden py-20 lg:py-28"
      aria-labelledby="parcours-title"
    >
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="parcours-title"
            className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Comment ça se passe.
          </h2>
          <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-dim">
            Rien ne se paie sur ce site. Pas de panier, pas de bouton
            d&apos;achat : vous ne réglez quoi que ce soit qu&apos;après avoir
            reçu un devis écrit et l&apos;avoir signé.
          </p>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PARCOURS.map((etape, i) => (
            <Reveal key={etape.step} delay={Math.min(i, 5) * 0.06}>
              <li>
                <span aria-hidden className="block h-px w-8 bg-volt" />
                <p className="mt-4 font-mono text-xs text-ink-faint">{etape.step}</p>
                <h3 className="mt-1.5 text-base font-semibold text-ink">
                  {etape.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">
                  {etape.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.2}>
          <div className="mt-12 border-t border-white/8 pt-8">
            <Link
              href="/demarrer"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-volt px-7 text-base font-semibold text-white transition-colors duration-300 hover:bg-volt-deep"
            >
              Commencer par le formulaire
              <ArrowRightIcon size={18} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
