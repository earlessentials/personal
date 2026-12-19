import type { MetadataRoute } from "next";
import pages from "@/content/discovery.json";
import { origin } from "@/lib/seo";
export const dynamic = "force-static";
// A deployment is not evidence of an editorial modification: omit guessed lastmod.
export default function sitemap(): MetadataRoute.Sitemap { return pages.map(({ path }) => ({ url: `${origin}${path}` })); }
