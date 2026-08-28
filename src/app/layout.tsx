import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/data";
import { MotionProvider } from "@/components/motion/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/* Geist Mono n'apparaît nulle part dans le hero — uniquement dans les
   numéros de section, les mentions gravées et les pages secondaires,
   toutes sous la ligne de flottaison. Sans `preload: false`, Next la
   précharge en priorité haute et ses 23 Ko disputent la bande passante
   au CSS et au JavaScript du premier écran. Elle se charge désormais
   quand elle est réellement rencontrée. */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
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
    "BLOO conçoit des sites internet et des contenus vidéo pensés pour capter l'attention, convaincre et convertir. Agence de création digitale.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "BLOO",
    title: "BLOO · L'attention devient des clients",
    description:
      "Sites internet et contenus vidéo pensés pour capter l'attention et convertir.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BLOO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BLOO · L'attention devient des clients",
    description:
      "Sites internet et contenus vidéo pensés pour capter l'attention et convertir.",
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
    "Agence de création digitale : sites internet et contenus vidéo.",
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
