"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GeneratedImage_a53_about__hero_1 } from "@/components/generated-assets";

const keyPoints = [
  "Independent, senior-led structural engineering",
  "Mass-timber hybrid and seismic retrofit specialists",
  "Licensed across Oregon and Washington",
];

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-background pt-10 pb-20 md:pb-28"
    >
      {/* Right-anchored tall mass-timber photograph, cropped to structural rhythm */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] md:block">
        <GeneratedImage_a53_about__hero_1 />
        {/* Directional edge gradient: paper ground fades over the photo's left edge only */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #f4f2ee 0%, rgba(244,242,238,0.85) 18%, rgba(244,242,238,0) 55%)",
          }}
        />
      </div>

      {/* Mobile hero image band */}
      <div className="relative mx-auto max-w-7xl px-6 md:hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
          <GeneratedImage_a53_about__hero_1 />
        </div>
      </div>

      {/* Subtle paper-grid texture behind copy only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[54%] md:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(31,42,51,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,42,51,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
              About the Firm
            </p>
            <h1
              id="about-hero-heading"
              className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-6xl lg:text-7xl"
            >
              About Northbridge Civil &amp; Structural
            </h1>
            <p className="mt-6 max-w-prose font-sans text-base leading-relaxed text-ink/70 md:text-lg">
              An independent structural engineering practice in Portland serving
              Oregon and Washington with mass-timber hybrids, seismic retrofits,
              peer reviews, and bridge inspections.
            </p>
            <ul className="mt-8 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-sm text-ink/80 md:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-offset-2 active:translate-y-px">
                <Link href="/contact">Inquire About a Project</Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:col-span-6 md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
