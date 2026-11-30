import type { Metadata } from "next";
import CapabilitiesCapabilityRowRetrofit from "../components/capabilities-capability-row-retrofit";
import CapabilitiesCapabilityRowReview from "../components/capabilities-capability-row-review";
import CapabilitiesCapabilityRowTimber from "../components/capabilities-capability-row-timber";
import CapabilitiesEngagementCta from "../components/capabilities-engagement-cta";
import CapabilitiesHero from "../components/capabilities-hero";
import CapabilitiesIndex from "../components/capabilities-index";
import CapabilitiesSiteFooter from "../components/capabilities-site-footer";
import CapabilitiesStandardsBand from "../components/capabilities-standards-band";

export const metadata: Metadata = {
  title: "Structural Engineering Consultancy Capabilities — HQ",
  description:
    "Discover structural engineering consultancy capabilities with Northbridge Civil & Structural. Providing verified options across Portland. Call us now.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <CapabilitiesHero />
      <CapabilitiesIndex />
      <CapabilitiesCapabilityRowTimber />
      <CapabilitiesCapabilityRowRetrofit />
      <CapabilitiesCapabilityRowReview />
      <CapabilitiesStandardsBand />
      <CapabilitiesEngagementCta />
      <CapabilitiesSiteFooter />
    </>
  );
}
