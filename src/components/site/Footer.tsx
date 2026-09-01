import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, FONDATEUR, LEGAL, NAV_LINKS, SERVICES } from "@/lib/data";

/* Footer : logo officiel (lockup complet), navigation, services,
   contact et mentions légales. Aucun réseau social affiché tant
   qu'aucun compte officiel n'existe. */
export function Footer() {
  return (
    <footer className="relative border-t border-white/8">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/brand/bloo-logo.png"
              alt="BLOO"
              width={1669}
              height={565}
              className="h-10 w-auto"
            />
            <p className="mt-6 max-w-[36ch] text-base leading-relaxed text-ink-dim">
              Le studio qui transforme l&apos;attention en clients.
              Sites et contenus vidéo, pensés pour être remarqués.
            </p>

            {/* Preuves d'existence : une personne, un lieu, des horaires.
                Les marqueurs restent visibles tant que la donnée manque —
                voir l'avertissement en tête de lib/data.ts. */}
            <ul className="mt-6 flex flex-col gap-2 text-sm text-ink-dim">
              <li>
                {FONDATEUR.nom.startsWith("[") ? (
                  <span className="rounded-md border border-dashed border-glow/40 bg-volt/8 px-2 py-0.5 font-mono text-[13px] text-glow">
                    {FONDATEUR.nom}
                  </span>
                ) : (
                  FONDATEUR.nom
                )}
              </li>
              <li>{FONDATEUR.zone}</li>
              <li>{FONDATEUR.disponibilite}</li>
              <li>
                {FONDATEUR.mobile.startsWith("[") ? (
                  <span className="rounded-md border border-dashed border-glow/40 bg-volt/8 px-2 py-0.5 font-mono text-[13px] text-glow">
                    {FONDATEUR.mobile}
                  </span>
                ) : (
                  <a
                    href={`tel:${FONDATEUR.mobile.replace(/\s/g, "")}`}
                    className="text-ink underline decoration-volt/60 underline-offset-4 transition-colors hover:text-glow"
                  >
                    {FONDATEUR.mobile}
                  </a>
                )}
              </li>
            </ul>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-block text-base text-ink underline decoration-volt/60 underline-offset-4 transition-colors hover:text-glow"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <nav className="lg:col-span-2 lg:col-start-7" aria-label="Navigation du site">
            <h3 className="text-sm font-semibold text-ink">Navigation</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="text-sm text-ink-dim transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-ink">Services</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {SERVICES.map((s) => (
                <li key={s.index} className="text-sm text-ink-dim">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          <nav className="lg:col-span-2" aria-label="Informations légales">
            <h3 className="text-sm font-semibold text-ink">Légal</h3>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-sm text-ink-dim transition-colors hover:text-ink"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-de-confidentialite"
                  className="text-sm text-ink-dim transition-colors hover:text-ink"
                >
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link
                  href="/conditions-generales-de-vente"
                  className="text-sm text-ink-dim transition-colors hover:text-ink"
                >
                  CGV
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-ink-faint">
            © {new Date().getFullYear()} {LEGAL.brand}. Tous droits réservés.
          </p>
          <p className="text-xs text-ink-faint">
            {LEGAL.status} · SIREN{" "}
            {LEGAL.siren.startsWith("[") ? (
              <span className="font-mono text-glow">{LEGAL.siren}</span>
            ) : (
              LEGAL.siren
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
