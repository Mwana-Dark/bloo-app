import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SERVICES } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

/* Lignes pleine largeur : le titre est le visuel. Au survol (desktop),
   la ligne s'ouvre et révèle promesse + bénéfice. Sur mobile tout est
   visible, rien ne dépend du hover. */
export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-x-clip py-24 lg:py-36"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <h2
            id="services-title"
            className="font-display max-w-[16ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl"
          >
            Ce qu&apos;on sait faire de mieux.
          </h2>
        </Reveal>

        <div className="mt-14 border-t border-white/8">
          {SERVICES.map((service, i) => (
            <Reveal key={service.index} delay={i * 0.08}>
              <a
                href="#offres"
                className="group relative block border-b border-white/8 py-8 transition-colors duration-500 hover:border-glow/30 lg:py-10"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 -mx-4 bg-gradient-to-r from-volt/0 via-volt/6 to-viole/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:-mx-6 lg:-mx-10"
                />
                <div className="relative grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-3 lg:gap-x-10">
                  <span className="font-mono text-sm text-ink-faint">{service.index}</span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink transition-colors duration-300 group-hover:text-glow sm:text-4xl lg:text-5xl">
                      {service.title}
                    </h3>
                    <div className="grid grid-rows-[1fr] transition-all duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="pt-4 text-lg font-medium text-ink">{service.hook}</p>
                        <p className="mt-2 max-w-[58ch] text-base leading-relaxed text-ink-dim">
                          {service.description}
                        </p>
                        <p className="mt-3 max-w-[58ch] text-sm text-glow/80">{service.benefit}</p>
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon
                    size={28}
                    aria-hidden
                    className="translate-y-1 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-glow"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
