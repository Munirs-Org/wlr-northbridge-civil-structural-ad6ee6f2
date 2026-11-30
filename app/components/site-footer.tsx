import Link from "next/link";
import { siteConfig } from "../../site-config";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Contact Us", href: "/contact" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full border-t border-[#d8d3ca] bg-[#f4f2ee]">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex items-center">
            <img
              src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
              alt="Northbridge Civil & Structural logo"
              loading="eager"
              decoding="sync"
              className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
            />
            <span className="sr-only">Northbridge Civil &amp; Structural</span>
          </Link>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1f2a33] transition-colors hover:text-[#b4761e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b4761e]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-[#d8d3ca] pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#1f2a33]">
              © 2026 Northbridge Civil &amp; Structural. All rights reserved.
            </p>
            {contact ? (
              <p className="text-sm text-[#1f2a33]">
                {contact.phone ? (
                  <a href="tel:5035550194" className="hover:text-[#b4761e]">
                    {contact.phone}
                  </a>
                ) : null}
                {contact.phone && contact.address ? <span className="mx-2">·</span> : null}
                {contact.address ? <span>{contact.address}</span> : null}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
