/**
 * Central site content. Edit this file to update copy, links and contact details.
 */
export const site = {
  name: "Oluwafemi Akanmu",
  shortName: "Femi Akanmu",
  role: "Contemporary Mixed-Media Artist",
  country: "Nigeria",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://oluwafemiakanmu.vercel.app",
  tagline: "Exploring African culture & identity",
  description:
    "Original mixed-media portraits by Nigerian artist Oluwafemi Akanmu, celebrating African culture, family and the dignity of Black identity. Exhibited in Nigeria and abroad. Originals and fine art prints.",
  links: {
    instagram: "https://www.instagram.com/oluwafemi_akanmu/",
    instagramDm: "https://ig.me/m/oluwafemi_akanmu",
    threads: "https://www.threads.net/@oluwafemi_akanmu",
    saatchi: "https://www.saatchiart.com/femoxy1",
  },
  handle: "@oluwafemi_akanmu",
  /**
   * Optional public contact email. When set, it is shown on the site and used as a
   * fallback channel if the inquiry form has no email delivery configured.
   */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
} as const;

export const nav = [
  { href: "/works", label: "Works" },
  { href: "/series", label: "Series" },
  { href: "/about", label: "About" },
  { href: "/collect", label: "Collect" },
  { href: "/contact", label: "Contact" },
] as const;
