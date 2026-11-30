import HomeDisciplinesGrid from "./components/home-disciplines-grid";
import HomeHero from "./components/home-hero";
import HomeMethodList from "./components/home-method-list";
import HomePrincipalsGrid from "./components/home-principals-grid";
import HomeStandardsBand from "./components/home-standards-band";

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
