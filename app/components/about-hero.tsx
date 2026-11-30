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
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-background pt-10 pb-20 md:pb-28"
    >
      {/* Right-anchored hero photograph, full-bleed to viewport right edge */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[46%] lg:w-[44%]">
        <GeneratedImage_a53_about__hero_1 />
        {/* Directional edge gradient fading the photo into the paper ground, stopping partway */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(to right, #f4f2ee 0%, rgba(244,242,238,0.85) 12%, rgba(244,242,238,0) 45%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to bottom, rgba(244,242,238,0.9) 0%, rgba(244,242,238,0.35) 40%, rgba(244,242,238,0) 70%)",
          }}
        />
      </div>

      {/* Subtle paper-grid texture behind copy only */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-full md:w-[58%]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(31,42,51,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,42,51,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to right, black 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:px-12 lg:gap-16">
        <div className="col-span-12 md:col-span-6">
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
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15"
                >
                  <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button asChild size="lg">
              <Link href="/contact">Inquire About a Project</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
