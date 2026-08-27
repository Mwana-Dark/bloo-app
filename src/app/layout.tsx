import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/data";
import { MotionProvider } from "@/components/motion/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Display : Archivo variable avec l'axe de largeur, poussé en
   extended pour faire écho aux lettres larges du wordmark officiel. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BLOO · L'attention devient des clients",
    template: "%s · BLOO",
  },
  description:
    "BLOO conçoit des sites internet et des contenus UGC pensés pour capter l'attention, convaincre et convertir. Agence création digitale, sur devis.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "BLOO",
    title: "BLOO · L'attention devient des clients",
    description:
      "Sites internet, UGC et vidéos publicitaires pensés pour capter l'attention et convertir.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BLOO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BLOO · L'attention devient des clients",
    description:
      "Sites internet, UGC et vidéos publicitaires pensés pour capter l'attention et convertir.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

/* Données structurées : uniquement des informations confirmées. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BLOO",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/bloo-logo.png`,
  email: "contact@getbloo.fr",
  description:
    "Agence de création digitale : sites internet, contenus UGC et vidéos publicitaires.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
