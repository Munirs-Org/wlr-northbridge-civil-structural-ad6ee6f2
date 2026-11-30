export default function CapabilitiesStandardsBand() {
  return (
    <section
      aria-labelledby="standards-band-heading"
      className="w-full bg-[var(--neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Photo column */}
          <div className="md:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10">
              <img
                src="/assets/images/capabilities__features-5__card-image.webp"
                alt="Underside of a highway bridge with inspection scaffolding in place"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Copy column */}
          <div className="md:col-span-5">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--primary)] tabular-nums">
              04
            </p>
            <h3
              id="standards-band-heading"
              className="mt-4 font-display text-2xl md:text-3xl text-white"
            >
              Bridge Inspection and Safety Standards
            </h3>
            <p className="mt-4 font-sans text-base text-white/75 max-w-prose">
              Highway bridge inspections across Oregon and Washington, documented
              to civic agency requirements.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Highway bridge soffit and substructure inspection",
                "Civic agency documentation",
                "Rigor in safety standards on every engagement",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-base text-white/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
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
