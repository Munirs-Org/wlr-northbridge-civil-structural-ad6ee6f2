export default function AboutStatementBand() {
  return (
    <section
      id="about-statement-band"
      aria-labelledby="about-statement-heading"
      className="w-full bg-[var(--accent-band,#1f2a33)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-white/60">
          Our Philosophy
        </p>
        <h2
          id="about-statement-heading"
          className="mt-6 max-w-4xl font-display text-4xl md:text-6xl leading-[1.08] tracking-tight text-white"
        >
          Our standard is safety, and precision is our practice.
        </h2>
        <div
          aria-hidden="true"
          className="mt-10 h-px w-40 bg-[var(--primary,#b4761e)]"
        />
      </div>
    </section>
  );
}
