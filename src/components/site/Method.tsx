import { Reveal } from "@/components/motion/Reveal";
import { STEPS } from "@/lib/offers";

export function Method() {
  return (
    <section id="methode" aria-labelledby="methode-titre" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Méthode</p>
          <h2 id="methode-titre" className="font-display mt-4 max-w-[20ch] text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[0.98] text-ink">
            Vous validez l&apos;idée <span className="glow-text">avant</span> qu&apos;on produise.
          </h2>
        </Reveal>

        <div role="list" className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-sun via-volt to-transparent lg:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div role="listitem" className="relative">
                <span className="font-display relative z-10 grid size-14 place-items-center rounded-full border-2 border-sun bg-night-950 text-lg font-extrabold text-sun">
                  {s.n}
                </span>
                <h3 className="font-display mt-6 text-2xl font-bold text-ink">
                  {s.title}
                  {s.n === "02" && (
                    <span className="ml-2 inline-block -translate-y-0.5 rounded-full bg-sun px-2 py-0.5 align-middle text-xs font-bold text-marine">
                      offert
                    </span>
                  )}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-dim">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
