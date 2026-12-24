import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL, CONTACT_EMAIL, LEGAL } from "@/lib/data";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { CookieBanner } from "@/components/consent/CookieBanner";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

/* Titres : Bricolage Grotesque, grasse et un peu resserrée. Elle a du
   caractère sans sortir de la rondeur du logo. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth"],
});

/* L'accueil est une page à part (public/accueil/index.html, servie à « / »
   par next.config.ts) : ces métadonnées sont celles des autres pages. */
const TITLE = "BLOO, automatisation pour les petites entreprises";
const DESCRIPTION =
  "Réservations, factures, relances, réponses aux clients : si c'est répétitif, je l'automatise. Prix fixe, dès 190 €.";
const PARTAGE = "/accueil/medias/partage-2.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · BLOO" },
  description: DESCRIPTION,
  applicationName: "BLOO",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "BLOO",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: PARTAGE, width: 1200, height: 630, alt: "BLOO : si c'est répétitif, je l'automatise." }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [PARTAGE] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#040824",
  colorScheme: "dark",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BLOO",
  legalName: `${LEGAL.exploitant} EI`,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: CONTACT_EMAIL,
  description: "Automatisation des tâches répétitives pour les petites entreprises, et pubs faites avec l'IA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <MotionProvider>{children}</MotionProvider>
        <CookieBanner />
      </body>
    </html>
  );
}
