"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Capabilities", href: "/capabilities" },
];

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const siteName = siteConfig?.header?.siteName ?? "Northbridge Civil & Structural";
  const logoSrc = siteConfig?.header?.logoImageSrc ?? "/assets/brand/logo.png";

  return (
    <header className="sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[#d8d3ca] bg-[#f4f2ee]/95 backdrop-blur supports-[backdrop-filter]:bg-[#f4f2ee]/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b4761e]"
        >
          <img
            src={logoSrc}
            alt={`${siteName} logo`}
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">{siteName}</span>
        </Link>

        {/* Centered nav (desktop) */}
        <nav aria-label="Primary" className="hidden md:flex flex-1 justify-center">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e] ${
                      active
                        ? "text-[#1f2a33] underline decoration-[#b4761e] decoration-2 underline-offset-8"
                        : "text-[#1f2a33]/80 hover:text-[#1f2a33] hover:bg-[#e9e6e0]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA (desktop) */}
        <div className="hidden md:block shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#b4761e] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9c6517] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e]"
          >
            Inquire About a Project
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1f2a33] hover:bg-[#e9e6e0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e] md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div id="mobile-nav" className="border-t border-[#d8d3ca] bg-[#f4f2ee] md:hidden">
          <nav aria-label="Mobile" className="px-6 py-4">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2.5 text-base font-medium text-[#1f2a33] hover:bg-[#e9e6e0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#b4761e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9c6517]"
            >
              Inquire About a Project
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
