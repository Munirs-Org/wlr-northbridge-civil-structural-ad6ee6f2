import Link from "next/link";

type Principal = {
  name: string;
  credential: string;
  focus: string;
};

const principals: Principal[] = [
  {
    name: "Maren Ostrand",
    credential: "SE Principal",
    focus: "Mass-timber hybrid commercial structures",
  },
  {
    name: "Devon Alcaraz",
    credential: "SE Principal",
    focus: "Seismic retrofit and existing-building evaluation",
  },
  {
    name: "Priya Raghunathan",
    credential: "SE Principal",
    focus: "Independent peer review and plan-check support",
  },
  {
    name: "Cal Whitmore",
    credential: "SE Principal",
    focus: "Highway bridge inspection and load rating",
  },
  {
    name: "Ines Kowalczyk",
    credential: "SE Principal",
    focus: "Steel and concrete delivery across Oregon and Washington",
  },
];

export default function HomePrincipalsGrid() {
  return (
    <section
      id="principals"
      aria-labelledby="principals-heading"
      className="w-full bg-[var(--surface-alt)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink/80">
          Principals: Senior Principals
        </p>
        <h2
          id="principals-heading"
          className="font-display text-3xl text-ink md:text-4xl"
        >
          The Engineers Who Sign the Work
        </h2>
        <p className="mt-3 max-w-xl text-base text-ink/70">
          Senior principals personally lead every engagement, from first site
          visit to final observation.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-16">
          {principals.map((principal) => (
            <Link
              key={principal.name}
              href="/about"
              className="group relative flex items-center gap-5 border-b border-[var(--border)] py-6 transition-colors duration-200 after:absolute after:inset-0 hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-inset"
            >
              <span className="relative block h-24 w-24 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface)]">
                <img
                  src="/assets/images/home__product-grid__card-image.webp"
                  alt={`Headshot of a Northbridge senior principal`}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg text-ink">
                  {principal.name}
                </span>
                <span className="mt-1 block text-sm font-semibold uppercase tracking-wide tabular-nums text-[var(--primary)]">
                  {principal.credential}
                </span>
                <span className="mt-1 block text-sm text-ink/60">
                  {principal.focus}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[var(--radius-button,8px)] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Meet the Firm
          </Link>
        </div>
      </div>
    </section>
  );
}
