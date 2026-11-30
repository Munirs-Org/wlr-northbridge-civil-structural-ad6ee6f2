import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "Independent structural engineering firm",
  "Serving Oregon and Washington",
  "Mass-timber, retrofit, and bridge disciplines",
];

export default function CapabilitiesHero() {
  return (
    <section
      aria-labelledby="capabilities-hero-heading"
      className="bg-background"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-20 md:grid-cols-12 md:px-12 md:py-28 lg:min-h-[100svh]">
        <div className="md:col-span-6">
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
            Northbridge Civil &amp; Structural
          </p>
          <h1
            id="capabilities-hero-heading"
            className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl"
          >
            Structural Engineering Consultancy Capabilities
          </h1>
          <p className="mt-5 max-w-prose font-sans text-base text-ink/70 md:text-lg">
            Mass-timber hybrid buildings, seismic retrofits, peer reviews, and
            highway bridge inspections across Oregon and Washington.
          </p>
          <ul className="mt-6 space-y-2.5">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 font-sans text-sm text-ink/80"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-sans text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:translate-y-px"
            >
              Inquire About a Project
            </Link>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
            <img
              src="/assets/images/capabilities__hero__background.webp"
              alt="Exposed glulam columns and CLT deck inside a mass-timber commercial building in warm daylight"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
