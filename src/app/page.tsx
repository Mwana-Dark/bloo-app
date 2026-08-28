import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BrokenGlass } from "@/components/site/BrokenGlass";
import { Services } from "@/components/site/Services";
import { Offers } from "@/components/site/Offers";
import { SitesShowcase } from "@/components/site/SitesShowcase";
import { UgcShowcase } from "@/components/site/UgcShowcase";
import { WhyBloo } from "@/components/site/WhyBloo";
import { Method } from "@/components/site/Method";
import { Testimonials } from "@/components/site/Testimonials";
import { Chain } from "@/components/site/Chain";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrokenGlass />
        <Services />
        <Offers />
        <SitesShowcase />
        <UgcShowcase />
        <WhyBloo />
        <Method />
        <Testimonials />
        <Chain />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
