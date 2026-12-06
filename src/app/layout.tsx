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

const TITLE = "BLOO · Pubs vidéo et images faites avec l'IA";
const DESCRIPTION =
  "Studio de pubs IA pour les marques e-commerce : vidéos 9:16 et 4:5, 3 accroches par vidéo, images publicitaires. Pub test à 290 €, puis de nouvelles créas chaque mois.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · BLOO" },
  description: DESCRIPTION,
  applicationName: "BLOO",
  keywords: [
    "pub IA",
    "publicité vidéo IA",
    "créas Meta Ads",
    "pub TikTok",
    "UGC IA",
    "agence créative e-commerce",
    "marque blanche pubs",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "BLOO",
    title: "Des pubs qui arrêtent le pouce · BLOO",
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BLOO, des pubs qui arrêtent le pouce : exemples de pubs IA pour une basket, une boisson et un parfum." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Des pubs qui arrêtent le pouce · BLOO",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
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
  description: "Studio de pubs vidéo et images faites avec l'IA pour les marques e-commerce.",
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
