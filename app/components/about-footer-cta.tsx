"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Contact", href: "/contact" },
];

export default function AboutFooterCta() {
  return (
    <section
      id="about-footer-cta"
      aria-label="Start a conversation"
      className="w-full bg-[#e9e6e0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#1f2a33]/60">
              Start a Conversation
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-[#1f2a33]">
              Bring your project to a senior engineer
            </h2>
            <div className="mt-6">
              <Button asChild>
                <Link href="/contact">Inquire About a Project</Link>
              </Button>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="font-sans text-sm text-[#1f2a33]/70">
              Direct lines to the firm. Every inquiry reaches a principal, not
              an intake queue.
            </p>
            <dl className="mt-5 space-y-3 font-sans text-sm text-[#1f2a33]/70 tabular-nums">
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                <dt className="text-xs uppercase tracking-[0.2em] text-[#1f2a33]/60 sm:w-24 sm:shrink-0 sm:pt-0.5">
                  Phone
                </dt>
                <dd>
                  <a
                    href="tel:+15035550194"
                    aria-label="Call Northbridge Civil and Structural at (503) 555-0194"
                    className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4761e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e9e6e0]"
                  >
                    (503) 555-0194
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                <dt className="text-xs uppercase tracking-[0.2em] text-[#1f2a33]/60 sm:w-24 sm:shrink-0 sm:pt-0.5">
                  Email
                </dt>
                <dd>
                  <a
                    href="mailto:inquiries@northbridgecivil.com"
                    aria-label="Email Northbridge Civil and Structural"
                    className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4761e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e9e6e0]"
                  >
                    inquiries@northbridgecivil.com
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                <dt className="text-xs uppercase tracking-[0.2em] text-[#1f2a33]/60 sm:w-24 sm:shrink-0 sm:pt-0.5">
                  Office
                </dt>
                <dd>820 NW Flanders St, Suite 400, Portland, OR 97209</dd>
              </div>
            </dl>
          </div>
        </div>

        <hr className="mt-12 border-0 border-t border-[#d8d3ca]" />

        <nav aria-label="Footer" className="mt-8">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-sm text-[#1f2a33]/70 underline-offset-4 hover:text-[#1f2a33] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b4761e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e9e6e0]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-sans text-xs text-[#1f2a33]/60">
            Northbridge Civil &amp; Structural · Portland, Oregon
          </p>
        </nav>
      </div>
    </section>
  );
}
