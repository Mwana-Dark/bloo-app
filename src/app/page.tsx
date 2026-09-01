import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BrokenGlass } from "@/components/site/BrokenGlass";
import { Services } from "@/components/site/Services";
import { Offers } from "@/components/site/Offers";
import { Parcours } from "@/components/site/Parcours";
import { Care } from "@/components/site/Care";
import { SitesShowcase } from "@/components/site/SitesShowcase";
import { UgcShowcase } from "@/components/site/UgcShowcase";
import { WhyBloo } from "@/components/site/WhyBloo";
import { Method } from "@/components/site/Method";
import { Constat } from "@/components/site/Constat";
import { Founder } from "@/components/site/Founder";
import { Faq } from "@/components/site/Faq";
import { Chain } from "@/components/site/Chain";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";

/*  La page est régénérée au maximum une fois par heure.

    Sans cela, la grille tarifaire serait figée au moment du build : le
    jour où les tarifs de lancement expirent (voir config/lancement),
    le site continuerait d'afficher les prix barrés jusqu'au prochain
    déploiement. Une heure suffit largement pour une bascule datée à la
    journée, et le coût de rendu reste marginal. */
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrokenGlass />
        <Services />
        <Offers />
        {/* Le parcours suit immédiatement les prix : c'est la question
            qui vient juste après la lecture d'un montant. */}
        <Parcours />
        <Care />
        <SitesShowcase />
        <UgcShowcase />
        <WhyBloo />
        <Method />
        <Constat />
        <Founder />
        <Faq />
        <Chain />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
