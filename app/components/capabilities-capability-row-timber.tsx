export default function CapabilitiesCapabilityRowTimber() {
  return (
    <section
      id="capability-mass-timber"
      aria-labelledby="capability-mass-timber-heading"
      className="relative overflow-hidden bg-[#f4f2ee] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[#d8d3ca]">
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
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#b4761e] tabular-nums">
              01
            </p>
            <h3
              id="capability-mass-timber-heading"
              className="mt-3 font-display text-2xl text-[#1f2a33] md:text-3xl"
            >
              Mass-Timber Hybrid
            </h3>
            <p className="mt-4 max-w-prose font-sans text-base text-[#1f2a33]/70">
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
                  className="flex items-start gap-3 font-sans text-base text-[#1f2a33]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-full bg-[#b4761e]"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none hidden select-none md:col-span-1 md:block"
          >
            <span className="block translate-x-1/2 font-display text-[9rem] leading-none text-[#b4761e]/25 tabular-nums">
              01
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
