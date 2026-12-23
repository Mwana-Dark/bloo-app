import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Prévisualisation sur téléphone / tablette.

     Depuis Next 15.2, le serveur de dev renvoie 403 sur tout ce qui
     vit sous /_next/ quand la requête vient d'une origine autre que
     `localhost`. Ouvrir http://<ip-du-mac>:3000 sur un mobile donne
     donc un HTML en 200… mais zéro JS et zéro CSS : page blanche.

     On autorise ici les trois plages privées RFC 1918 plus la plage
     du partage de connexion iPhone (172.20.10.x). Le matcher de Next
     découpe l'hôte sur les points et compare segment par segment :
     `192.168.*.*` couvre donc n'importe quelle IP du réseau local,
     même après un renouvellement DHCP.

     Ceci ne concerne QUE `next dev`. La production (`next start`,
     Vercel) n'est pas touchée par ce réglage. */
  allowedDevOrigins: [
    "192.168.*.*",
    "10.*.*.*",
    "172.16.*.*",
    "172.20.*.*",
    "*.local",
  ],

  /* En-têtes de sécurité sur toutes les pages.
     - HSTS : le navigateur n'utilise plus que HTTPS pendant 2 ans
       (Vercel redirige déjà tout HTTP vers HTTPS).
     - nosniff, Referrer-Policy, Permissions-Policy : durcissement de base.
     - frame-ancestors : le site ne peut pas être affiché dans le cadre
       d'un autre site (anti-clickjacking). Pas de CSP plus stricte : le
       calendrier Cal.com charge ses propres scripts. */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
      { source: "/accueil/medias/:fichier*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },

  /* L'accueil (automatisation) est une page HTML autonome, avec sa 3D :
     public/accueil/, sources dans accueil/. Les pubs vivent sur /pubs. */
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/accueil/index.html" }], afterFiles: [], fallback: [] };
  },
  async redirects() {
    return [{ source: "/accueil", destination: "/", permanent: true }];
  },

  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
