"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactFooterCta() {
  return (
    <section
      aria-labelledby="contact-footer-cta-heading"
      className="w-full bg-[#1f2a33] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="font-sans text-xs uppercase tracking-widest text-white/50">
            Northbridge Civil &amp; Structural
          </p>
          <h2
            id="contact-footer-cta-heading"
            className="font-display text-3xl md:text-5xl text-white"
          >
            Connect with Precision Engineering
          </h2>
          <p className="font-sans text-sm text-white/70">
            820 NW Flanders St, Suite 400, Portland, OR 97209
          </p>
          <Button
            asChild
            variant="link"
            className="font-sans text-sm text-white underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-white"
          >
            <Link href="/capabilities">Back to Capabilities</Link>
          </Button>
        </div>

        <div className="mt-16 border-t border-white/15 pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-lg text-white">
              Northbridge Civil &amp; Structural
            </p>
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="font-sans text-sm text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white"
              >
                Careers
              </Link>
              <Link
                href="/capabilities"
                className="font-sans text-sm text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="font-sans text-sm text-white/70 underline-offset-4 hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white"
              >
                Contact
              </Link>
            </nav>
          </div>
          <p className="mt-6 font-sans text-xs text-white/50">
            © 2025 Northbridge Civil &amp; Structural
          </p>
        </div>
      </div>
    </section>
  );
}
