import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { works } from "@/content/works";

const display = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Contemporary African Portrait Artist`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Oluwafemi Akanmu",
    "Femi Akanmu",
    "Nigerian artist",
    "contemporary African art",
    "African portrait painting",
    "mixed-media artist",
    "charcoal and acrylic",
    "buy African art",
    "The Beauty of Unspoken Things",
    "The Embrace",
    "Ogbomoso artist",
    "Saatchi Art",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Original Contemporary African Portraits`,
    description: site.description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Original Contemporary African Portraits`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d151d",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#artist`,
      name: site.name,
      alternateName: site.shortName,
      jobTitle: site.role,
      nationality: "Nigerian",
      url: site.url,
      sameAs: [site.links.instagram, site.links.threads, site.links.saatchi],
      birthDate: "1994",
      birthPlace: "Ogbomoso, Oyo State, Nigeria",
      alumniOf: "Emmanuel Alayande College of Education",
      knowsAbout: ["Contemporary African art", "Portrait painting", "Mixed media"],
    },
    ...works.map((w) => ({
      "@type": "VisualArtwork",
      name: w.title,
      url: `${site.url}/#${w.slug}`,
      image: `${site.url}${w.views[0].src.src}`,
      creator: { "@id": `${site.url}/#artist` },
      ...(w.year ? { dateCreated: String(w.year) } : {}),
      artMedium: w.medium,
      artform: "Painting",
      artworkSurface: "Canvas",
      width: { "@type": "Distance", name: `${w.size.w} in` },
      height: { "@type": "Distance", name: `${w.size.h} in` },
      ...(w.price
        ? {
            offers: {
              "@type": "Offer",
              price: w.price,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${site.url}/#${w.slug}`,
            },
          }
        : {}),
    })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-canvas">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-canvas focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
