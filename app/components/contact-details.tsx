import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const audiences = [
  {
    title: "Architects",
    body: "Collaborate with our principal engineers on mass-timber hybrid structural systems from schematic design through stamped drawings.",
    href: "/capabilities",
    cta: "See capabilities",
  },
  {
    title: "Civic Agencies",
    body: "Peer reviews, bridge inspections, and seismic assessments delivered to public standards across Oregon and Washington.",
    href: "/about",
    cta: "About the firm",
  },
  {
    title: "Commercial Developers",
    body: "Feasibility studies, retrofit scoping, and structural due diligence for commercial projects in Portland and beyond.",
    href: "/contact",
    cta: "Start a conversation",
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
          <div className="h-px w-full bg-[var(--primary)]" aria-hidden="true" />
          <p className="font-sans text-base leading-relaxed text-ink/70 max-w-2xl">
            Service geography is Portland, Oregon and Washington State.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {audiences.map((a) => (
            <div
              key={a.title}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]"
            >
              <Link
                href={a.href}
                className="after:absolute after:inset-0"
                aria-label={`${a.title}: ${a.cta}`}
              >
                <h3 className="font-display text-xl text-ink">{a.title}</h3>
              </Link>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink/70">
                {a.body}
              </p>
              <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                <span className="inline-flex flex-1 min-w-[110px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[var(--primary)] px-4 py-2 font-sans text-sm font-medium text-[var(--primary)]">
                  {a.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-10 md:mt-16 md:grid-cols-3 md:gap-8">
          <a
            href="tel:+15035550194"
            className="group flex items-start gap-3 rounded-lg p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-sm font-medium tracking-wide text-ink/60">
                Phone
              </span>
              <span className="block font-sans text-base text-ink tabular-nums group-hover:text-[var(--primary)]">
                (503) 555-0194
              </span>
            </span>
          </a>
          <a
            href="mailto:inquiries@northbridgecivil.com"
            className="group flex items-start gap-3 rounded-lg p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-sm font-medium tracking-wide text-ink/60">
                Email
              </span>
              <span className="block font-sans text-base text-ink group-hover:text-[var(--primary)]">
                inquiries@northbridgecivil.com
              </span>
            </span>
          </a>
          <div className="flex items-start gap-3 p-2">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-sm font-medium tracking-wide text-ink/60">
                Office
              </span>
              <span className="block font-sans text-base text-ink tabular-nums">
                820 NW Flanders St, Suite 400, Portland, OR 97209
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
