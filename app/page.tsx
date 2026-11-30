import type { Metadata } from "next";
import HomeDisciplinesGrid from "./components/home-disciplines-grid";
import HomeHero from "./components/home-hero";
import HomeMethodList from "./components/home-method-list";
import HomePrincipalsGrid from "./components/home-principals-grid";
import HomeStandardsBand from "./components/home-standards-band";

export const metadata: Metadata = {
  title: "Structural Engineering Consultancy Portland, Or — HQ",
  description:
    "Discover structural engineering consultancy portland, or with Northbridge Civil & Structural. Providing verified options across Portland. Call us now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeDisciplinesGrid />
      <HomeMethodList />
      <HomeStandardsBand />
      <HomePrincipalsGrid />
    </>
  );
}
