import type { Metadata } from "next";
import { GeneratedImage_a53_about__hero_1 } from "@/components/generated-assets";
import AboutFooterCta from "../components/about-footer-cta";
import AboutHero from "../components/about-hero";
import AboutPeopleGrid from "../components/about-people-grid";
import AboutSplitEditorial from "../components/about-split-editorial";
import AboutStatementBand from "../components/about-statement-band";

export const metadata: Metadata = {
  title: "About Northbridge Civil & Structural | Northbridge",
  description:
    "Discover about northbridge civil & structural with Northbridge Civil & Structural. Offering verified quality and support in Portland. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <GeneratedImage_a53_about__hero_1 />
        </div>
        <AboutHero />
      </div>
      <AboutSplitEditorial />
      <AboutStatementBand />
      <AboutPeopleGrid />
      <AboutFooterCta />
    </>
  );
}
