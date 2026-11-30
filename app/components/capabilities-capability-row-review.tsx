export default function CapabilitiesCapabilityRowReview() {
  return (
    <section
      id="capability-peer-review"
      aria-labelledby="capability-peer-review-heading"
      className="relative bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Ochre numeral bleeding left edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 top-1/2 hidden -translate-y-1/2 select-none font-display text-[7rem] leading-none text-ochre/25 tabular-nums md:block lg:-left-10 lg:text-[9rem]"
          >
            03
          </span>

          {/* Photo left */}
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-alt">
              <img
                src="/assets/images/capabilities__features-4__card-image.webp"
                alt="A Northbridge principal engineer reviewing structural drawings in the Portland office"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Copy right */}
          <div className="md:col-span-6 md:col-start-7">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ochre tabular-nums">
              03
            </p>
            <h3
              id="capability-peer-review-heading"
              className="mt-3 font-display text-2xl text-ink md:text-3xl"
            >
              Peer Review
            </h3>
            <p className="mt-4 max-w-prose font-sans text-base text-ink/70">
              Independent structural peer reviews for developers and architects:
              independent analysis of drawings and calculations,
              constructability findings, and clear written recommendations
              before permits are pulled.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Independent drawing and calculation review",
                "Constructability and risk findings",
                "Written recommendations for permit",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-base text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-ochre"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
