import Link from "next/link";

const items = [
  {
    num: "01",
    title: "Mass-Timber Hybrid",
    blurb: "Commercial structures pairing engineered timber with steel and concrete.",
    href: "/capabilities#mass-timber-hybrid",
  },
  {
    num: "02",
    title: "Seismic Retrofit",
    blurb: "Upgrading existing buildings to meet current Oregon seismic standards.",
    href: "/capabilities#seismic-retrofit",
  },
  {
    num: "03",
    title: "Peer Review",
    blurb: "Independent structural review of designs before permits are pulled.",
    href: "/capabilities#peer-review",
  },
  {
    num: "04",
    title: "Bridge Inspection",
    blurb: "Highway bridge inspection and load rating across Oregon and Washington.",
    href: "/capabilities#bridge-inspection",
  },
];

export default function CapabilitiesIndex() {
  return (
    <section className="bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
          Disciplines
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink">
          Explore Structural Engineering Consultancy Capabilities
        </h2>
        <p className="mt-4 max-w-xl font-sans text-base text-ink/70">
          Four core disciplines, one accountable engineering team.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8 md:divide-x md:divide-[var(--border)]">
          {items.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className="group relative block overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:border-0 md:bg-transparent md:p-6 md:transition-none md:rounded-none md:overflow-visible"
            >
              <span
                aria-hidden="true"
                className="after:absolute after:inset-0"
              />
              <span className="block font-display text-3xl tabular-nums text-[var(--primary)]/70 transition-colors duration-200 group-hover:text-[var(--primary)]">
                {item.num}
              </span>
              <h3 className="mt-4 font-display text-xl text-ink">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-sm text-ink/70">{item.blurb}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
