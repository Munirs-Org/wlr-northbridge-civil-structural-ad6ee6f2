import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Contact", href: "/contact" },
];

export default function CapabilitiesSiteFooter() {
  return (
    <section
      aria-label="Northbridge Civil & Structural footer"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          <div className="min-w-0">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
              Northbridge Civil &amp; Structural
            </p>
            <h2 className="mt-3 font-display text-xl text-ink">
              Northbridge Civil &amp; Structural
            </h2>
            <p className="mt-3 font-sans text-sm text-ink/60 tabular-nums">
              820 NW Flanders St, Suite 400, Portland, OR 97209
            </p>
            <p className="mt-1 font-sans text-sm text-ink/60 tabular-nums">
              <a
                href="tel:+15035550194"
                className="hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                (503) 555-0194
              </a>
              {" · "}
              <a
                href="mailto:inquiries@northbridgecivil.com"
                className="break-all hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                inquiries@northbridgecivil.com
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="min-w-0 md:justify-self-end">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-ink/60 hover:text-ink hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center rounded-[8px] bg-primary px-5 py-2.5 font-sans text-sm font-medium text-white hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              Contact
            </Link>
          </nav>
        </div>

        <hr className="mt-12 border-t border-border" />

        <p className="mt-6 font-sans text-xs text-ink/60 tabular-nums">
          © {new Date().getFullYear()} Northbridge Civil &amp; Structural. Serving Portland, OR and the Pacific Northwest.
        </p>
      </div>
    </section>
  );
}
