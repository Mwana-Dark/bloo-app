import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ShieldCheckIcon,
  CoinsIcon,
  FilmSlateIcon,
} from "@phosphor-icons/react/dist/ssr";

/* Le fil d'actualité qui défile dans le téléphone : chaque pub est
   présentée comme un vrai post sponsorisé. Marques inventées. */
const FEED = [
  { src: "/pubs/02-basket-sport.webp", brand: "Pulso", alt: "Exemple de pub pour une basket de course, titre « 260 g. »" },
  { src: "/pubs/03-soin-probleme-solution.webp", brand: "Ombelle", alt: "Exemple de pub pour un sérum, titre « Peau qui tire à 16 h ? »" },
  { src: "/pubs/05-casque-tech.webp", brand: "Vague", alt: "Exemple de pub pour un casque sans fil, titre « Silence. »" },
  { src: "/pubs/06-bougie-emotion.webp", brand: "Veillée", alt: "Exemple de pub pour une bougie, titre « dimanche soir, version douce. »" },
];

function FeedPost({ src, brand, alt, priority }: (typeof FEED)[number] & { priority?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white">
      <figcaption className="flex items-center gap-2 px-3 py-2">
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-volt to-marine text-[10px] font-bold text-white">
          {brand[0]}
        </span>
        <span className="text-[11px] font-semibold text-slate-900">{brand}</span>
        <span className="text-[10px] text-slate-500">· Sponsorisé</span>
      </figcaption>
      <Image src={src} alt={alt} width={1080} height={1350} sizes="260px" priority={priority} className="block w-full" />
    </figure>
  );
}

export function Hero() {
  return (
    <section className="grain relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      {/* Halos de lumière de la marque */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[10%] top-[-10%] h-[70vh] w-[60vw] rounded-full bg-volt/35 blur-[120px]" />
        <div className="absolute -left-[15%] bottom-[-20%] h-[50vh] w-[50vw] rounded-full bg-marine/80 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.07)_1px,transparent_0)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-10">
        <div>
          <p className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 py-1.5 pl-2 pr-4 text-xs font-medium text-ink-dim backdrop-blur sm:text-sm">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-sun" />
            </span>
            Studio de pubs IA pour les marques e-commerce
          </p>

          <h1
            className="font-display hero-rise mt-6 text-[clamp(2.75rem,8vw,6.4rem)] font-extrabold leading-[0.92] text-ink"
            style={{ "--rise-delay": "0.08s" } as React.CSSProperties}
          >
            Des pubs qui{" "}
            <span className="highlight" style={{ "--hl-delay": "0.7s" } as React.CSSProperties}>
              arrêtent
            </span>{" "}
            <span className="glow-text">le pouce.</span>
          </h1>

          <p
            className="hero-rise mt-7 max-w-[34rem] text-lg leading-relaxed text-ink-dim sm:text-xl"
            style={{ "--rise-delay": "0.16s" } as React.CSSProperties}
          >
            Vidéos et images publicitaires faites avec l&apos;IA pour Meta,
            TikTok et Instagram.{" "}
            <strong className="font-semibold text-ink">
              Chaque vidéo arrive avec 3 accroches à tester
            </strong>
            , et de nouvelles créas chaque mois avant que les anciennes ne
            lassent.
          </p>

          <div
            className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ "--rise-delay": "0.24s" } as React.CSSProperties}
          >
            <Link
              href="/demarrer?offre=pub-test"
              className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-full bg-sun px-7 text-base font-bold text-marine shadow-[0_14px_44px_rgba(255,210,63,0.3)] transition-transform hover:-translate-y-0.5 sm:text-lg"
            >
              Commander ma Pub test · 290 €
              <ArrowRightIcon size={20} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href="#exemples"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full border border-white/15 px-7 text-base font-semibold text-ink transition-colors hover:border-white/35 hover:bg-white/5"
            >
              Voir 8 exemples
            </Link>
          </div>

          <ul
            className="hero-rise mt-9 grid gap-3 text-sm text-ink-dim sm:grid-cols-3"
            style={{ "--rise-delay": "0.32s" } as React.CSSProperties}
          >
            <li className="flex items-center gap-2.5">
              <FilmSlateIcon size={20} className="shrink-0 text-sun" aria-hidden />
              Concept validé par vous avant production
            </li>
            <li className="flex items-center gap-2.5">
              <CoinsIcon size={20} className="shrink-0 text-sun" aria-hidden />
              Prix fixes, affichés ici
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheckIcon size={20} className="shrink-0 text-sun" aria-hidden />
              Garantie sur la Pub test
            </li>
          </ul>
        </div>

        {/* Téléphone : un fil sponsorisé qui défile, entouré de formats */}
        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <div
            aria-hidden
            className="drift absolute -left-6 top-16 hidden w-[42%] overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:block lg:-left-14"
            style={{ "--rot": "-8deg", "--drift": "9s" } as React.CSSProperties}
          >
            <Image src="/pubs/08-boisson-story.webp" alt="" width={1080} height={1920} sizes="200px" className="block w-full" />
          </div>
          <div
            aria-hidden
            className="drift absolute -right-4 bottom-10 hidden w-[44%] overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:block lg:-right-8"
            style={{ "--rot": "7deg", "--drift": "11s" } as React.CSSProperties}
          >
            <Image src="/pubs/01-parfum-luxe.webp" alt="" width={1080} height={1350} sizes="200px" className="block w-full" />
          </div>

          <div className="hero-rise relative mx-auto w-[min(78vw,300px)]" style={{ "--rise-delay": "0.2s" } as React.CSSProperties}>
            <div className="rounded-[2.8rem] bg-gradient-to-b from-white/30 to-white/5 p-[3px] shadow-[0_40px_120px_rgba(43,75,255,0.45)]">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[2.65rem] bg-[#eef0f6]">
                <div aria-hidden className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
                <div className="h-full px-2.5 pt-12">
                  <div className="flex animate-marquee-vertical flex-col gap-3 [--duration:38s] [--gap:12px]">
                    {FEED.map((p, i) => (
                      <FeedPost key={p.src} {...p} priority={i === 0} />
                    ))}
                  </div>
                  <div aria-hidden className="flex animate-marquee-vertical flex-col gap-3 pt-3 [--duration:38s] [--gap:12px]">
                    {FEED.map((p) => (
                      <FeedPost key={`b-${p.src}`} {...p} alt="" />
                    ))}
                  </div>
                </div>
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#eef0f6] to-transparent" />
              </div>
            </div>

            <span className="absolute -left-4 top-1/3 rounded-full bg-sun px-3.5 py-2 text-xs font-bold text-marine shadow-lg sm:-left-10">
              3 accroches / vidéo
            </span>
            <span className="absolute -right-3 top-[58%] rounded-full border border-white/15 bg-night-800/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-lg backdrop-blur sm:-right-10">
              9:16 · 4:5
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
