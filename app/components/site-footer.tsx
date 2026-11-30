import Link from "next/link";
import { siteConfig } from "../../site-config";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Contact Us", href: "/contact" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full bg-[#f4f2ee] border-t border-[#d8d3ca]">
      <div className="mx-auto max-w-6xl px-6 py-10">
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

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] font-medium text-[#1f2a33] hover:text-[#b4761e] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b4761e]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {contact && (contact.phone || contact.email || contact.address) ? (
          <div className="mt-8 flex flex-col gap-1 text-sm text-[#1f2a33]/80">
            {contact.phone ? (
              <a href={`tel:${contact.phone.replace(/[^0-9]/g, "")}`} className="hover:text-[#b4761e] transition-colors">
                {contact.phone}
              </a>
            ) : null}
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="hover:text-[#b4761e] transition-colors">
                {contact.email}
              </a>
            ) : null}
            {contact.address ? <span>{contact.address}</span> : null}
          </div>
        ) : null}

        <div className="mt-8 border-t border-[#d8d3ca] pt-6">
          <p className="text-sm text-[#1f2a33]/80">
            {siteConfig.footer?.legal ??
              "© 2026 Northbridge Civil & Structural. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
