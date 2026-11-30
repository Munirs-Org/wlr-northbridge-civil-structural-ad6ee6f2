export default function CapabilitiesCapabilityRowTimber() {
  return (
    <section
      id="capability-mass-timber"
      aria-labelledby="capability-mass-timber-heading"
      className="relative overflow-hidden bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border">
              <img
                src="/assets/images/capabilities__features-2__card-image.webp"
                alt="Mass-timber commercial building under construction with exposed glulam frame"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary tabular-nums">
              01
            </p>
            <h3
              id="capability-mass-timber-heading"
              className="mt-3 font-display text-2xl text-foreground md:text-3xl"
            >
              Mass-Timber Hybrid
            </h3>
            <p className="mt-4 max-w-prose font-sans text-base text-foreground/70">
              Structural design for mass-timber hybrid commercial buildings
              across Oregon, coordinating glulam frames, CLT decks, and steel
              connector detailing from schematic through stamped drawings.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Glulam and CLT structural design",
                "Steel connector plate coordination",
                "Code pathway support for tall timber",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-sm text-foreground/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            aria-hidden="true"
            className="hidden md:col-span-1 md:flex md:justify-end"
          >
            <span className="font-display text-[7rem] leading-none text-primary/25 tabular-nums lg:text-[9rem]">
              01
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
