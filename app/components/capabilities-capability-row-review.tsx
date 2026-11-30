export default function CapabilitiesCapabilityRowReview() {
  return (
    <section
      id="capability-peer-review"
      aria-labelledby="capability-peer-review-heading"
      className="bg-[#f4f2ee] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Photo left */}
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#d8d3ca] bg-[#e9e6e0]">
              <img
                src="/assets/images/capabilities__features-4__card-image.webp"
                alt="A Northbridge principal engineer reviewing structural drawings in the Portland office"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Ochre numeral bleeding left edge */}
          <div className="hidden md:col-span-1 md:block">
            <span
              aria-hidden="true"
              className="font-display block -ml-6 select-none text-6xl font-semibold leading-none text-[#b4761e] tabular-nums"
            >
              03
            </span>
          </div>

          {/* Copy right */}
          <div className="md:col-span-6">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#b4761e] tabular-nums">
              03
            </p>
            <h3
              id="capability-peer-review-heading"
              className="font-display mt-3 text-2xl text-[#1f2a33] md:text-3xl"
            >
              Peer Review
            </h3>
            <p className="font-sans mt-4 max-w-prose text-base text-[#1f2a33]/70">
              Independent structural peer reviews for developers and architects:
              independent analysis of drawings and calculations,
              constructability findings, and clear written recommendations.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Independent drawing and calculation review",
                "Constructability and risk findings",
                "Written recommendations for permit",
              ].map((point) => (
                <li
                  key={point}
                  className="font-sans flex items-start gap-3 text-base text-[#1f2a33]/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#b4761e]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
