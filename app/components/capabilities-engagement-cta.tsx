import Link from "next/link";
import { ArrowRight } from "lucide-react";

const points = [
  {
    title: "How to Scope",
    body: "Bring us drawings, site constraints, or an existing structure. We review what exists, define the analysis needed, and scope the engagement from there.",
  },
  {
    title: "Service Geography",
    body: "We scope from Portland and serve the Pacific Northwest, with project work across Oregon and Washington.",
  },
  {
    title: "Who We Serve",
    body: "Commercial developers and architects, plus owners needing peer reviews and inspections scoped per project.",
  },
];

export default function CapabilitiesEngagementCta() {
  return (
    <section className="bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
          Working With Us
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink">
          How to Scope an Engagement with Northbridge
        </h2>
        <p className="mt-4 max-w-2xl font-sans text-base text-ink/70">
          Bring us drawings, site constraints, or an existing structure. We
          scope from Portland and serve the Pacific Northwest.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {points.map((point) => (
            <div
              key={point.title}
              className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <span
                aria-hidden="true"
                className="mb-3 inline-block h-2 w-2 rounded-full bg-[var(--primary)]"
              />
              <h3 className="font-display text-xl text-ink">{point.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">
                {point.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 font-sans text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Inquire About a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
