import Link from "next/link";

const principals = [
  {
    name: "Maren Holtvik",
    credential: "SE Principal",
    focus: "Mass-timber hybrid commercial structures",
  },
  {
    name: "Daniel Okafor",
    credential: "SE Principal",
    focus: "Seismic retrofit and existing-building evaluation",
  },
  {
    name: "Priya Raghunathan",
    credential: "SE Principal",
    focus: "Independent peer review and plan check",
  },
  {
    name: "Thomas Lindgren",
    credential: "SE Principal",
    focus: "Highway bridge inspection and load rating",
  },
  {
    name: "Elena Vasquez",
    credential: "SE Principal",
    focus: "Steel and concrete commercial delivery",
  },
];

export default function HomePrincipalsGrid() {
  return (
    <section
      id="principals"
      aria-labelledby="principals-heading"
      className="bg-[var(--color-surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-semibold tracking-wide text-[var(--color-ink)]/80 mb-10">
          Principals: Senior Principals
        </p>
        <h2
          id="principals-heading"
          className="font-display text-3xl md:text-4xl text-[var(--color-ink)] max-w-2xl"
        >
          The Engineers Who Sign the Work
        </h2>
        <p className="mt-4 max-w-xl text-base text-[var(--color-ink)]/70">
          Senior principals personally lead every engagement, from first site
          visit to final observation.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-16">
          {principals.map((p) => (
            <Link
              key={p.name}
              href="/about"
              className="group relative flex items-center gap-6 border-b border-[var(--color-border)] py-6 transition-colors hover:bg-[var(--color-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-inset after:absolute after:inset-0"
            >
              <img
                src="/assets/images/home__product-grid__card-image.webp"
                alt={`Headshot of ${p.name}, senior principal at Northbridge Civil & Structural`}
                loading="eager"
                decoding="sync"
                className="h-24 w-24 shrink-0 rounded-[var(--radius-md)] object-cover"
              />
              <div className="min-w-0">
                <h3 className="font-display text-xl text-[var(--color-ink)]">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm uppercase tracking-wide text-[var(--color-ink)]/60 tabular-nums">
                  {p.credential}
                </p>
                <p className="mt-2 text-sm text-[var(--color-ink)]/70">
                  {p.focus}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
          >
            Meet the Firm
          </Link>
        </div>
      </div>
    </section>
  );
}
