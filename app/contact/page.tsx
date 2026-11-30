import type { Metadata } from "next";
import ContactDetails from "../components/contact-details";
import ContactFooterCta from "../components/contact-footer-cta";
import ContactForm from "../components/contact-form";
import ContactHero from "../components/contact-hero";

export const metadata: Metadata = {
  title: "Contact Northbridge Civil & Structural Official HQ",
  description:
    "Discover contact northbridge civil & structural with Northbridge Civil & Structural. Offering verified quality and support in Portland. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactDetails />
      <ContactFooterCta />
    </>
  );
}
