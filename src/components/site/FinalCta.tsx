import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT_EMAIL } from "@/lib/data";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-titre" className="px-4 pb-24 sm:px-6 sm:pb-32 lg:px-10">
      <Reveal>
        <div className="grain relative mx-auto max-w-[1320px] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-volt via-volt-deep to-marine px-6 py-20 text-center sm:px-12 sm:py-28">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-white/15 blur-[90px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 size-96 rounded-full bg-sun/25 blur-[110px]" />
          <span
            aria-hidden
            className="relative mx-auto grid size-16 place-items-center rounded-full bg-sun"
            style={{ animation: "play-pulse 2.4s ease-in-out infinite" }}
          >
            <span className="ml-1 inline-block size-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-marine" />
          </span>
          <h2 id="cta-titre" className="font-display relative mx-auto mt-8 max-w-[16ch] text-[clamp(2.4rem,6.5vw,5.4rem)] font-extrabold leading-[0.95] text-white">
            Votre prochaine pub <span className="highlight">commence ici.</span>
          </h2>
          <p className="relative mx-auto mt-6 max-w-[48ch] text-lg leading-relaxed text-white/85">
            Quatre questions, deux minutes. On vous répond sous 24 h ouvrées
            avec une proposition claire et son prix.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/demarrer?offre=pub-test"
              className="group inline-flex min-h-[60px] items-center gap-3 rounded-full bg-sun px-8 text-lg font-bold text-marine shadow-[0_16px_50px_rgba(255,210,63,0.4)] transition-transform hover:-translate-y-0.5"
            >
              Commander ma Pub test · 290 €
              <ArrowRightIcon size={20} weight="bold" className="transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-[48px] items-center text-base font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              ou poser une question
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
