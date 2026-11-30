/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Northbridge Civil & Structural",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Capabilities","href":"/capabilities"}] },
    cta: {"label":"Inquire About a Project","href":"/contact","action":"navigate","target":"/contact","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"(503) 555-0194","email":"inquiries@northbridgecivil.com","promoText":"Portland, OR"},
    headerBackground: "#f4f2ee",
    navAlignment: "center",
  },
  footer: {
    siteName: "Northbridge Civil & Structural",
    columns: [{"title":"Navigation","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Capabilities","href":"/capabilities"}]},{"title":"Locations","links":[{"label":"Portland, OR","href":"/contact"}]},{"title":"Contact","links":[{"label":"(503) 555-0194","href":"tel:5035550194"},{"label":"820 NW Flanders St, Suite 400, Portland, OR 97209","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"phone":"(503) 555-0194","address":"820 NW Flanders St, Suite 400, Portland, OR 97209","serviceAreas":["Portland, OR"],"email":"inquiries@northbridgecivil.com"},
    legal: "© 2026 Northbridge Civil & Structural. All rights reserved.",
  },
};
