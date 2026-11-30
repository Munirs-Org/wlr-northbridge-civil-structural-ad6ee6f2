const steps = [
  {
    label: "Investigate",
    description:
      "Site conditions, existing drawings, and load-path review establish what the structure actually carries today.",
  },
  {
    label: "Analyze",
    description:
      "Modeling, code loading, and seismic demand calculations test every option against Oregon and Washington code.",
  },
  {
    label: "Document",
    description:
      "Stamped drawings, specifications, and calculation packages give permit reviewers and builders a complete set.",
  },
  {
    label: "Deliver",
    description:
      "Construction-phase support, observation, and closeout keep the built work true to the stamped intent.",
  },
];

export default function HomeMethodList() {
  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-semibold tracking-wide text-ink/80 mb-10">
          Method: A Measured Method
        </p>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <span
              aria-hidden="true"
              className="pointer-events-none hidden select-none font-display text-[16rem] leading-none text-ink/5 lg:block xl:text-[20rem]"
            >
              M
            </span>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2
              id="method-heading"
              className="font-display text-3xl md:text-4xl text-ink"
            >
              From First Site Visit to Stamped Drawings
            </h2>
            <p className="mt-4 max-w-[65ch] text-base text-ink/70">
              A four-step process that keeps owners, architects, and contractors
              aligned at every load path.
            </p>
            <dl className="mt-10">
              {steps.map((step, i) => (
                <div
                  key={step.label}
                  className={
                    i === 0
                      ? "grid grid-cols-1 gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
                      : "grid grid-cols-1 gap-2 border-t border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-8"
                  }
                >
                  <dt className="font-display text-xl text-primary tabular-nums">
                    <span className="mr-3 text-sm text-ink/50">
                      0{i + 1}
                    </span>
                    {step.label}
                  </dt>
                  <dd className="text-base text-ink/70">{step.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
