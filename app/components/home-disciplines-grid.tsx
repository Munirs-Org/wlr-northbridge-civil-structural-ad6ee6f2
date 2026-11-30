import Link from "next/link";

const disciplines = [
  {
    numeral: "01",
    title: "Mass-Timber Hybrid",
    body: "Full structural design for CLT and glulam commercial buildings.",
  },
  {
    numeral: "02",
    title: "Seismic Retrofit",
    body: "Existing-building strengthening to current Oregon code.",
  },
  {
    numeral: "03",
    title: "Peer Review",
    body: "Independent design checks for owners and jurisdictions.",
  },
  {
    numeral: "04",
    title: "Bridge Inspection",
    body: "NBIS-compliant highway bridge inspections.",
  },
];

export default function HomeDisciplinesGrid() {
  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-semibold tracking-wide text-ink/80 mb-10">
          Disciplines: Four Disciplines, One Standard
        </p>
        <h2
          id="disciplines-heading"
          className="font-display text-3xl md:text-4xl text-ink max-w-2xl"
        >
          Explore Structural Engineering Consultancy Portland, Or
        </h2>
        <p className="mt-4 text-sm md:text-base text-ink/70 max-w-xl">
          Every engagement runs through the same licensed, peer-checked
          standard, whichever discipline leads.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border overflow-hidden rounded-[12px]">
          {disciplines.map((d) => (
            <div key={d.numeral} className="relative bg-surface overflow-hidden">
              <Link
                href="/capabilities"
                className="group flex h-full flex-col p-6 md:p-8 after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-6xl tabular-nums text-primary transition-colors duration-200 group-hover:bg-primary/10 rounded-md px-1 -mx-1"
                >
                  {d.numeral}
                </span>
                <h3 className="mt-6 font-display text-xl text-ink">{d.title}</h3>
                <p className="mt-2 text-sm md:text-base text-ink/70">{d.body}</p>
                <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  View Capabilities
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/capabilities"
            className="relative z-10 inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-[8px] bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            View Capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
