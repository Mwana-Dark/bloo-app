import Image from "next/image";
import Link from "next/link";

/* Logo officiel (30/11/2026) : « bloo » arrondi, triangle « lecture »
   jaune dans le dernier o. Rendu en PNG transparent depuis le SVG
   source (COMMERCIAL/PUBS-IA/LOGO/). */
export function Logo({
  tone = "white",
  className = "h-7 w-auto sm:h-8",
  priority = false,
}: {
  tone?: "white" | "blue";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link href="/" aria-label="BLOO, accueil" className="inline-flex shrink-0 items-center">
      <Image
        src={tone === "white" ? "/brand-v2/logo-white.png" : "/brand-v2/logo-blue.png"}
        alt="bloo"
        width={458}
        height={178}
        priority={priority}
        sizes="120px"
        className={className}
      />
    </Link>
  );
}
