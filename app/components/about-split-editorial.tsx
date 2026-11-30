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
            <div className="lg:sticky lg:top-28">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
                Our Story
              </p>
              <h2
                id="firm-story-heading"
                className="mt-4 font-display text-4xl md:text-5xl leading-[1.1] tracking-tight text-ink"
              >
                Independence, Rigor, Senior-Led Delivery
              </h2>
              <p className="mt-4 font-sans text-sm text-ink/60">
                About Northbridge Civil &amp; Structural Story
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="space-y-8">
              <div className="border-t border-primary pt-8">
                <p className="font-sans text-base leading-relaxed text-ink/75 max-w-prose">
                  Northbridge Civil &amp; Structural is an independent
                  structural engineering practice based in Portland, Oregon.
                  We are owned and led by the engineers who stamp every
                  drawing, so the judgment on your project belongs to the
                  people accountable for it.
                </p>
              </div>
              <p className="font-sans text-base leading-relaxed text-ink/75 max-w-prose">
                Our work spans mass-timber hybrid commercial buildings,
                seismic retrofits of existing structures, independent peer
                reviews, and highway bridge inspections across Oregon and
                Washington. Each discipline is delivered by a senior
                principal directly, without layers of handoff between
                proposal and stamped deliverable.
              </p>
              <p className="font-sans text-base leading-relaxed text-ink/75 max-w-prose">
                That structure keeps our standards high and our advice
                candid. When a detail deserves scrutiny, we say so early,
                document the reasoning, and carry the same rigor from the
                first site visit through final inspection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
