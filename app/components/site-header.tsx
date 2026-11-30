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
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const siteName = siteConfig?.header?.siteName ?? "Northbridge Civil & Structural";

  return (
    <header
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b border-[#d8d3ca] bg-[#f4f2ee]/95 backdrop-blur supports-[backdrop-filter]:bg-[#f4f2ee]/90"
      style={{ height: "80px" }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b4761e]"
          aria-label={siteName}
        >
          <img
            src={siteConfig?.header?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="Northbridge Civil & Structural logo"
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">Northbridge Civil &amp; Structural</span>
        </Link>

        {/* Centered nav (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex flex-1 items-center justify-center"
        >
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-[8px] px-3 py-2 text-[15px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e] ${
                      active
                        ? "text-[#1f2a33]"
                        : "text-[#1f2a33]/75 hover:text-[#1f2a33]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA */}
        <div className="hidden md:flex shrink-0 items-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#b4761e] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#9c6318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e]"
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
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] text-[#1f2a33] md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-[#d8d3ca] bg-[#f4f2ee] px-6 pb-6 pt-4"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-[8px] px-3 py-2.5 text-[15px] font-medium text-[#1f2a33] hover:bg-[#e9e6e0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-[8px] bg-[#b4761e] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#9c6318] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e]"
          >
            Inquire About a Project
          </Link>
        </div>
      ) : null}
    </header>
  );
}
