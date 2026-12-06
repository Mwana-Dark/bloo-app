import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { FAQ } from "@/lib/offers";
import { CONTACT_EMAIL } from "@/lib/data";

/* <details> natif : fonctionne sans JavaScript, au clavier et avec
   les lecteurs d'écran. Les réponses sont aussi publiées en données
   structurées (FAQPage) dans la page d'accueil. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titre" className="relative py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Questions</p>
          <h2 id="faq-titre" className="font-display mt-4 text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] text-ink">
            Tout ce qu&apos;on vous dit <span className="glow-text">avant</span> de signer.
          </h2>
          <p className="mt-6 max-w-[40ch] leading-relaxed text-ink-dim">
            Une autre question ? Écrivez-nous à{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-2 font-semibold text-ink underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex min-h-[64px] cursor-pointer items-center justify-between gap-6 py-4 text-left">
                <span className="font-display text-lg font-bold text-ink sm:text-xl">{f.q}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-ink transition-transform duration-300 group-open:rotate-45 group-open:border-sun group-open:bg-sun group-open:text-marine">
                  <PlusIcon size={16} weight="bold" aria-hidden />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 pr-12 leading-relaxed text-ink-dim">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
