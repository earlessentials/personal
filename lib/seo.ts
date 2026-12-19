import type { Metadata } from "next";
import pages from "@/content/discovery.json";

export const origin = "https://pearlinglim.com";
export const personId = `${origin}/#pearling-lim`;
export const websiteId = `${origin}/#website`;
export const person = {
  "@type": "Person", "@id": personId,
  name: "Pearling Lim", url: `${origin}/about/`,
  description: "Brand strategist, copywriter and ghostwriter. Creator of Pearl’s Cove and Story Empowers.",
  jobTitle: "Brand strategist, copywriter and ghostwriter",
  knowsAbout: ["Copywriting", "Strategic copywriting", "Ghostwriting", "Social copywriting", "LinkedIn strategy", "Thought leadership", "Personal branding", "Brand strategy", "Storytelling"],
  sameAs: ["https://www.linkedin.com/in/pearlinglim/"],
  image: `${origin}/media/pearling-shore-portrait.jpg`,
};

export function pageMetadata(path: string): Metadata {
  const page = pages.find((entry) => entry.path === path);
  if (!page) throw new Error(`Register reviewed public page: ${path}`);
  const url = `${origin}${path}`;
  return {
    title: { absolute: page.title }, description: page.description,
    alternates: { canonical: url, types: { "application/rss+xml": `${origin}/feed.xml` } },
    openGraph: { title: page.title, description: page.description, url, siteName: "Pearl’s Cove", type: "website", images: [{ url: `${origin}/media/pearling-shore-portrait.jpg`, alt: "Pearling Lim" }] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [`${origin}/media/pearling-shore-portrait.jpg`] },
  };
}

export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
