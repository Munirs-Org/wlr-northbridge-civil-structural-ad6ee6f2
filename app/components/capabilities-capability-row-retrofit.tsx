export default function CapabilitiesCapabilityRowRetrofit() {
  return (
    <section
      id="capability-seismic-retrofit"
      aria-labelledby="capability-seismic-retrofit-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div
            aria-hidden="true"
            className="font-display text-6xl leading-none text-ochre tabular-nums md:col-span-1 md:text-7xl"
          >
            02
          </div>

          <div className="md:col-span-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ochre tabular-nums">
              02
            </p>
            <h3
              id="capability-seismic-retrofit-heading"
              className="mt-3 font-display text-2xl text-ink md:text-3xl"
            >
              Seismic Retrofit
            </h3>
            <p className="mt-4 max-w-prose font-sans text-base text-ink/70">
              Seismic upgrades for existing commercial structures: lateral
              system assessment, steel bracing and strengthening design, and
              phased construction plans that keep buildings in service while
              the work proceeds.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Lateral system assessment",
                "Steel bracing and strengthening design",
                "Phased work in occupied buildings",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-base text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-ochre"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-alt">
              <img
                src="/assets/images/capabilities__features-3__card-image.webp"
                alt="Steel seismic bracing installed on an existing concrete commercial structure"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
