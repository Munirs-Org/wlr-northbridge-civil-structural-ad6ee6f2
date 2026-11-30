export default function HomeStandardsBand() {
  const commitments = [
    {
      title: "Licensed Practice",
      body: "Licensed Oregon and Washington practice with documented QA review on every deliverable we stamp.",
    },
    {
      title: "Current-Code Loading",
      body: "Current-code seismic and gravity loading applied to every analysis, from concept through construction documents.",
    },
    {
      title: "Independent Checks",
      body: "Independent internal checks before any drawing leaves the office, signed off by a senior engineer.",
    },
  ];

  return (
    <section
      id="standards-band"
      aria-labelledby="standards-band-heading"
      className="w-full bg-[var(--neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="mb-10 text-sm font-semibold tracking-wide text-white/80">
          Standards: Safety Is the Specification
        </p>
        <h2
          id="standards-band-heading"
          className="font-display text-3xl md:text-4xl text-white"
        >
          Safety and Compliance, Checked Twice
        </h2>
        <p className="mt-4 max-w-2xl text-base text-white/75">
          Independent review, current-code loading, and documented QA on every
          deliverable we stamp.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {commitments.map((item) => (
            <div key={item.title}>
              <div
                aria-hidden="true"
                className="mb-6 h-px w-full bg-[var(--primary)]"
              />
              <h3 className="font-display text-xl text-white">{item.title}</h3>
              <p className="mt-3 text-base text-white/75">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
