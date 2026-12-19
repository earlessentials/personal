import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { origin, person, websiteId, personId } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";

const siteUrl = origin;

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.title}` },
  description: site.description,
  metadataBase: new URL(siteUrl),
  openGraph: { title: site.title, description: site.description, type: "website" },
  authors: [{ name: "Pearling Lim", url: `${origin}/about/` }],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><StructuredData value={{ "@context": "https://schema.org", "@graph": [person, { "@type": "WebSite", "@id": websiteId, name: site.title, url: `${origin}/`, inLanguage: "en", publisher: { "@id": personId } }] }}/></head><body>{children}</body></html>;
}
