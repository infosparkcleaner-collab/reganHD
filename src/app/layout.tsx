import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/brand/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/seo";
import { linings, locations, site, skus } from "@/content/site";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jbmono", subsets: ["latin"], weight: ["500"] });

const title = "Remanufactured Heavy-Duty Brake Shoes & Kits | Regan HD";
const description =
  "Regan HD remanufactures heavy-duty truck brake shoes and supplies new kits with Regan and Marathon linings. FMSI 4707, 4709, 4711. Assembled in Canada.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Regan HD" },
  description,
  applicationName: "Regan HD",
  category: "Automotive parts",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title, description, url: "/", type: "website", locale: "en_CA", siteName: "Regan HD" },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#070d1a" };

// Site-wide structured data. Address and email are from the client catalogue; add telephone when the client supplies one.
const orgId = `${siteUrl}/#organization`;
const graph = [
  {
    "@type": "Organization",
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    alternateName: ["ReganHD", "Regan HD Inc."],
    brand: linings.filter((l) => l.brand === "Regan").map((l) => ({ "@type": "Brand", name: l.name })),
    url: siteUrl,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.address.street,
      addressLocality: site.contact.address.city,
      addressRegion: site.contact.address.region,
      postalCode: site.contact.address.postalCode,
      addressCountry: site.contact.address.country,
    },
    location: locations.map((l) => ({ "@type": "Place", name: `${site.name} ${l.city}`, address: { "@type": "PostalAddress", addressLocality: l.city, addressRegion: l.region, addressCountry: l.country === "Canada" ? "CA" : "US" } })),
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.contact.email, areaServed: ["CA", "US"], availableLanguage: "English" },
    logo: { "@type": "ImageObject", url: `${siteUrl}/images/brand/regan-hd-logo-tight.png`, width: 1507, height: 376 },
    image: `${siteUrl}/opengraph-image.jpg`,
    description,
    slogan: site.slogan,
    areaServed: [
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "United States" },
    ],
    knowsAbout: ["Remanufactured heavy-duty brake shoes", "Brake shoe refurbishing", "Brake shoe relining", "Brake shoe cores", "Heavy-duty brake linings", "FMSI brake shoe numbers", "Brake hardware kits", "Marathon Brake Systems linings"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Heavy-duty brake linings by FMSI number",
      itemListElement: linings.map((l) => ({
        "@type": "Offer",
        url: l.slug === "regan-severe-duty" ? `${siteUrl}/products/regan-severe-duty` : `${siteUrl}/products#${l.slug}`,
        itemOffered: { "@type": "Product", name: `${l.name} ${l.rating} brake lining`, brand: { "@type": "Brand", name: l.brand === "Regan" ? site.name : "Marathon Brake Systems" }, additionalProperty: { "@type": "PropertyValue", name: "FMSI numbers", value: skus.join(", ") } },
      })),
    },
  },
  { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Regan HD", inLanguage: "en-CA", publisher: { "@id": orgId } },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${archivo.variable} ${inter.variable} ${mono.variable} h-full antialiased`}>
      <body id="top" className="flex min-h-full flex-col">
        <JsonLd data={graph} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
