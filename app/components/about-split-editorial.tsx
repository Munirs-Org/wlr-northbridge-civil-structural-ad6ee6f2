export default function AboutSplitEditorial() {
  return (
    <section
      id="firm-story"
      aria-labelledby="firm-story-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
                Our Story
              </p>
              <h2
                id="firm-story-heading"
                className="mt-4 font-display text-4xl md:text-5xl leading-[1.1] tracking-tight text-ink"
              >
                Independence, Rigor, Senior-Led Delivery
              </h2>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
              About Northbridge Civil &amp; Structural Story
            </p>
            <div className="mt-4 border-t border-primary pt-6">
              <p className="font-sans text-base leading-relaxed text-ink/75 max-w-prose">
                Northbridge Civil &amp; Structural is an independent structural
                engineering firm based in Portland, Oregon. We are owned and run
                by the engineers who stamp the drawings, so every deliverable
                carries the judgment of a senior principal rather than a
                handoff.
              </p>
            </div>
            <p className="mt-6 font-sans text-base leading-relaxed text-ink/75 max-w-prose">
              Our practice concentrates on mass-timber hybrid commercial
              buildings, seismic retrofits, independent peer reviews, and
              highway bridge inspections across Oregon and Washington. Each
              discipline is led in-house, and each project is scoped directly
              with the client before analysis begins.
            </p>
            <p className="mt-6 font-sans text-base leading-relaxed text-ink/75 max-w-prose">
              That structure keeps our work accountable. Reviews are checked
              twice, assumptions are documented, and clients hear from the
              engineer responsible for their structure at every stage of the
              engagement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
