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
};

export default nextConfig;
