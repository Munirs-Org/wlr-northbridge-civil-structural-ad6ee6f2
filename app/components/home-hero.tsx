import Link from "next/link";

const keyPoints = [
  "Mass-timber hybrid commercial buildings",
  "Seismic retrofits and peer reviews",
  "Highway bridge inspections, OR and WA",
];

export default function HomeHero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] bg-background pt-10 pb-20 md:pb-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-6">
          <p className="text-sm font-semibold tracking-wide text-ink/80">
            The Practice: Structural Engineering
          </p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-[14ch] font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl"
          >
            Engineering the Pacific Northwest, Precisely
          </h1>
          <p className="mt-6 max-w-prose text-base text-ink/70 md:text-lg">
            Independent structural engineering for mass-timber buildings,
            seismic retrofits, peer reviews, and bridge inspections across
            Oregon and Washington.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Inquire About a Project
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {keyPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm text-ink/80">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative self-stretch md:col-span-6">
          <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-full md:min-h-[560px] md:aspect-auto aspect-[4/5] md:aspect-auto">
            <img
              src="/assets/images/home__hero__background.webp"
              alt="Warm-lit interior of a mass-timber building with glulam columns and steel connector plates"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
