import Link from "next/link";

const principals = [
  {
    name: "Michael J. North, SE",
    discipline: "Principal, Mass-Timber Lead",
    img: "/assets/images/about__features-2__card-image.webp",
    alt: "Portrait of Michael J. North, SE, Mass-Timber Lead",
  },
  {
    name: "David Chen, SE",
    discipline: "Principal, Seismic & Retrofit",
    img: "/assets/images/about__features-2__card-image.webp",
    alt: "Portrait of David Chen, SE, Seismic & Retrofit Principal",
  },
  {
    name: "Sarah J. Jones, SE, PE",
    discipline: "Principal, Bridge Inspections",
    img: "/assets/images/about__features-2__card-image-3.webp",
    alt: "Portrait of Sarah J. Jones, SE, PE, Bridge Inspections Principal",
  },
  {
    name: "Robert B. Brown, SE",
    discipline: "Principal, Peer Review",
    img: "/assets/images/about__features-2__card-image-4.webp",
    alt: "Portrait of Robert B. Brown, SE, Peer Review Principal",
  },
];

export default function AboutPeopleGrid() {
  return (
    <section
      id="about-people-grid"
      aria-labelledby="about-people-grid-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
          Senior Principals
        </p>
        <h2
          id="about-people-grid-heading"
          className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-ink"
        >
          The engineers who sign every deliverable
        </h2>
        <p className="mt-4 max-w-2xl font-sans text-base text-ink/70">
          Each principal remains personally involved from schematic design
          through construction administration.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
          {principals.map((p) => (
            <article key={p.name} className="overflow-hidden">
              <Link
                href="/contact"
                aria-label={`Inquire about ${p.discipline} with ${p.name}`}
                className="group relative flex items-center gap-6 rounded-lg p-2 transition-opacity after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 hover:opacity-90"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-md border border-border bg-surface-alt md:h-32 md:w-32">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="min-w-0 flex-col">
                  <span className="mb-1.5 inline-flex max-w-full truncate font-sans text-sm uppercase tracking-[0.12em] text-ink/60 tabular-nums">
                    {p.discipline}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl tracking-tight text-ink">
                    {p.name}
                  </h3>
                </div>
              </Link>
              <div className="mt-6 h-px w-full bg-border" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 font-sans text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Inquire About a Project
          </Link>
        </div>
      </div>
    </section>
  );
}
