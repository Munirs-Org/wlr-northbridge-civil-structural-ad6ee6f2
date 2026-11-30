import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Direct line to principal engineers, not a call center",
  "Portland HQ serving Oregon and Washington",
  "Mass-timber, seismic retrofit, peer review, and bridge inspection",
];

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left column: eyebrow, H1, supporting line, key points, CTA */}
          <div className="lg:col-span-7">
            <p className="font-sans text-sm font-medium tracking-wide text-ink/60">
              The Practice: Structural Engineering
            </p>
            <h1
              id="contact-hero-heading"
              className="mt-4 font-display text-5xl leading-[1.02] tracking-tight text-ink md:text-6xl lg:text-7xl"
            >
              Contact Northbridge Civil &amp; Structural
            </h1>
            <p className="mt-6 max-w-[65ch] font-sans text-base leading-relaxed text-ink/70 md:text-lg">
              Reach our principal engineers directly to discuss mass-timber
              hybrid systems, seismic retrofits, peer reviews, or bridge
              inspections across Oregon and Washington.
            </p>

            <ul className="mt-8 space-y-3">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-sm leading-relaxed text-ink/80 md:text-base"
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
              <Button asChild size="lg">
                <a href="#inquiry-form">Inquire About a Project</a>
              </Button>
            </div>
          </div>

          {/* Right column: tall full-height mass-timber interior photograph */}
          <div className="lg:col-span-5">
            <div className="relative h-80 w-full overflow-hidden rounded-xl border border-border sm:h-[28rem] lg:h-full lg:min-h-[36rem]">
              <img
                src="/assets/images/contact__hero__background.webp"
                alt="Warm daylight interior of an exposed mass-timber frame with glulam columns, steel connector plates, and a concrete core"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
