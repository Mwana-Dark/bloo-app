import { Reveal } from "@/components/motion/Reveal";

const PAINS = [
  {
    k: "01",
    title: "La même pub depuis des semaines",
    text: "Votre audience l'a vue dix fois. Elle ne s'arrête plus, elle scrolle.",
  },
  {
    k: "02",
    title: "Une seule accroche testée",
    text: "Si les deux premières secondes ne parlent pas, le reste de la vidéo n'existe pas.",
  },
  {
    k: "03",
    title: "Un tournage pour chaque nouvelle pub",
    text: "Trop cher et trop lent pour suivre le rythme des plateformes.",
  },
];

export function Problem() {
  return (
    <section aria-labelledby="constat-titre" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Le constat</p>
          <h2 id="constat-titre" className="font-display mt-4 max-w-[18ch] text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[0.98] text-ink">
            Votre pub marchait. <span className="glow-text">Puis plus rien.</span>
          </h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-dim">
            Sur Meta et TikTok, les mêmes personnes voient vos pubs encore et
            encore. À force, elles ne les regardent plus. La réponse n&apos;est
            pas forcément de dépenser plus : c&apos;est de leur montrer
            autre chose.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.08}>
              <div className="group h-full rounded-card border border-white/8 bg-gradient-to-b from-night-800 to-night-900 p-7 transition-colors hover:border-white/20">
                <p className="font-display text-5xl font-extrabold text-white/12 transition-colors group-hover:text-sun/60">{p.k}</p>
                <h3 className="font-display mt-6 text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-dim">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 rounded-card border border-volt/40 bg-volt/10 p-6 text-lg leading-relaxed text-ink sm:p-8 sm:text-xl">
            <strong className="text-sun">BLOO fabrique des pubs neuves avec l&apos;IA</strong>, à prix
            fixe, pour que vous ayez toujours quelque chose de nouveau à tester.
            Pas de tournage, pas de mannequin à payer, pas de matériel.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
