import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { Preloader } from "@/components/Preloader";
import { PRELOADED_KEY } from "@/lib/preloader";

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
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
      // The inline script below sets data-loading / data-preloaded before hydration
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;sessionStorage.getItem(${JSON.stringify(PRELOADED_KEY)})?d.setAttribute("data-preloaded",""):d.setAttribute("data-loading","")}catch(e){document.documentElement.setAttribute("data-preloaded","")}`,
          }}
        />
        <noscript>
          <style>{".preloader{display:none}"}</style>
        </noscript>
      </head>
      <body className="min-h-full bg-ink text-canvas">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-canvas focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Preloader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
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
