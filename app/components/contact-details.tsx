import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const audiences = [
  {
    title: "Architects",
    body: "Collaborate with our principal engineers on mass-timber hybrid structural systems from schematic design through stamped drawings.",
    href: "/capabilities",
    linkLabel: "Explore capabilities",
  },
  {
    title: "Civic Agencies",
    body: "Peer reviews, highway bridge inspections, and seismic assessments delivered to public standards across Oregon and Washington.",
    href: "/about",
    linkLabel: "About the firm",
  },
  {
    title: "Commercial Developers",
    body: "Feasibility studies, retrofit scoping, and structural due diligence for commercial projects in Portland and beyond.",
    href: "/contact",
    linkLabel: "Start a conversation",
  },
];

export default function ContactDetails() {
  return (
    <section
      id="focus-geography"
      aria-labelledby="focus-geography-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-4">
          <p className="font-sans text-sm font-medium tracking-wide text-ink/60">
            Our Focus &amp; Geography
          </p>
          <h2
            id="focus-geography-heading"
            className="font-display text-3xl md:text-4xl text-ink"
          >
            Contact Northbridge Civil &amp; Structural Directly
          </h2>
          <p className="font-sans text-base leading-relaxed text-ink/70 max-w-2xl">
            Service geography is Portland, Oregon and Washington State.
          </p>
          <div className="h-px w-full bg-[var(--primary)]/40" aria-hidden="true" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {audiences.map((a) => (
            <div
              key={a.title}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]/50"
            >
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 font-sans text-xs font-medium tracking-wide text-ink/70">
                Audience
              </span>
              <h3 className="font-display text-xl text-ink">{a.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink/70">
                {a.body}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href={a.href}
                  className="after:absolute after:inset-0 after:z-0 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-md"
                >
                  {a.linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          <a
            href="tel:+15035550194"
            className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-sm font-medium text-ink">Phone</span>
              <span className="block font-sans text-base tabular-nums text-ink/70">
                (503) 555-0194
              </span>
            </span>
          </a>
          <a
            href="mailto:inquiries@northbridgecivil.com"
            className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-sm font-medium text-ink">Email</span>
              <span className="block font-sans text-base break-all text-ink/70">
                inquiries@northbridgecivil.com
              </span>
            </span>
          </a>
          <div className="flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-sm font-medium text-ink">Office</span>
              <span className="block font-sans text-base tabular-nums text-ink/70">
                820 NW Flanders St, Suite 400, Portland, OR 97209
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
