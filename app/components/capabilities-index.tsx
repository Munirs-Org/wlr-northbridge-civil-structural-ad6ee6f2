import Link from "next/link";

const items = [
  {
    num: "01",
    title: "Mass-Timber Hybrid",
    href: "/capabilities#mass-timber-hybrid",
    blurb: "Commercial structures pairing engineered timber with steel and concrete.",
  },
  {
    num: "02",
    title: "Seismic Retrofit",
    href: "/capabilities#seismic-retrofit",
    blurb: "Strengthening existing buildings for Pacific Northwest ground motion.",
  },
  {
    num: "03",
    title: "Peer Review",
    href: "/capabilities#peer-review",
    blurb: "Independent checks of drawings, calculations, and connection design.",
  },
  {
    num: "04",
    title: "Bridge Inspection",
    href: "/capabilities#bridge-inspection",
    blurb: "Highway bridge condition assessment and safety reporting.",
  },
];

export default function CapabilitiesIndex() {
  return (
    <section
      id="capabilities-index"
      aria-labelledby="capabilities-index-heading"
      className="w-full bg-[var(--surface-alt)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
          Disciplines
        </p>
        <h2
          id="capabilities-index-heading"
          className="mt-3 font-display text-3xl md:text-4xl text-ink"
        >
          Explore Structural Engineering Consultancy Capabilities
        </h2>
        <p className="mt-4 max-w-xl font-sans text-base text-ink/70">
          Four core disciplines, one accountable engineering team.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-4 md:gap-8 md:divide-x md:divide-[var(--border)]">
          {items.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)] md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <span
                aria-hidden="true"
                className="block font-display text-4xl tabular-nums text-[var(--primary)]/70 transition-colors duration-200 group-hover:text-[var(--primary)]"
              >
                {item.num}
              </span>
              <h3 className="mt-4 font-display text-xl text-ink">{item.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">
                {item.blurb}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
