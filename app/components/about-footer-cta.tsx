"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Contact", href: "/contact" },
];

export default function AboutFooterCta() {
  return (
    <section
      id="about-footer-cta"
      aria-label="Bring your project to a senior engineer"
      className="w-full bg-surface-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* CTA column */}
          <div className="md:col-span-4">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
              Start a Conversation
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-ink">
              Bring your project to a senior engineer
            </h2>
            <div className="mt-6">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-offset-2">
                <Link href="/contact">Inquire About a Project</Link>
              </Button>
            </div>
          </div>

          {/* Contact facts column */}
          <div className="md:col-span-6 md:col-start-7">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60">
              Direct Contact
            </p>
            <dl className="mt-3 space-y-3 font-sans text-sm text-ink/70 tabular-nums">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60 sm:w-24 shrink-0">
                  Address
                </dt>
                <dd>820 NW Flanders St, Suite 400, Portland, OR 97209</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60 sm:w-24 shrink-0">
                  Phone
                </dt>
                <dd>
                  <a
                    href="tel:+15035550194"
                    aria-label="Call Northbridge Civil & Structural at (503) 555-0194"
                    className="underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2"
                  >
                    (503) 555-0194
                  </a>
                </dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-ink/60 sm:w-24 shrink-0">
                  Email
                </dt>
                <dd>
                  <a
                    href="mailto:inquiries@northbridgecivil.com"
                    aria-label="Email Northbridge Civil & Structural"
                    className="underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-offset-2"
                  >
                    inquiries@northbridgecivil.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <hr className="my-10 border-0 border-t bg-border" />

        {/* Footer nav */}
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-ink/70 underline-offset-4 hover:underline hover:text-ink focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {link.label}
            </Link>
          ))}
          <span className="ml-auto font-sans text-xs text-ink/60">
            Northbridge Civil & Structural
          </span>
        </nav>
      </div>
    </section>
  );
}
