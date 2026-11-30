import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
      id="principals"
      aria-labelledby="principals-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
          Senior Principals
        </p>
        <h2
          id="principals-heading"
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
                className="group relative flex items-center gap-6 rounded-xl p-2 transition-colors after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-lg bg-surface-alt md:h-36 md:w-36">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
                  />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="mb-1.5 inline-flex max-w-full truncate font-sans text-xs uppercase tracking-[0.12em] text-ink/60 tabular-nums">
                    {p.discipline}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl tracking-tight text-ink">
                    {p.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-2 font-sans text-sm font-medium text-primary">
                    Inquire About a Project
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
              <div className="mt-6 h-px w-full bg-border" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
