const steps = [
  {
    label: "Investigate",
    description:
      "Site conditions, existing drawings, and load-path review establish what the structure actually carries today.",
  },
  {
    label: "Analyze",
    description:
      "Modeling, code loading, and seismic demand calculations test every option against Oregon and Washington codes.",
  },
  {
    label: "Document",
    description:
      "Stamped drawings, specifications, and calculation packages give the permit set and the field crew one source of truth.",
  },
  {
    label: "Deliver",
    description:
      "Construction-phase support, observation, and closeout keep the stamped intent intact through the final connection.",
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
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative hidden lg:col-span-4 lg:block">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-display text-[16rem] leading-none text-foreground/5"
            >
              M
            </span>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="mb-10 text-sm font-semibold tracking-wide text-ink/80">
              Method: A Measured Method
            </p>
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
            <dl className="mt-12">
              {steps.map((step, i) => (
                <div
                  key={step.label}
                  className={`grid grid-cols-1 gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  <dt className="flex items-baseline gap-3">
                    <span className="font-display text-lg text-primary tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="font-display text-xl text-ink">
                      {step.label}
                    </span>
                  </dt>
                  <dd className="text-base leading-relaxed text-ink/70">
                    {step.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
