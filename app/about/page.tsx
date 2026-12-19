import { StructuredData } from "@/components/StructuredData";
import { origin, personId } from "@/lib/seo";
import { pageMetadata } from "@/lib/seo";
import { LadyInShore } from "@/components/LadyInShore";
import "../lady-in-shore/shore.css";

export const metadata = pageMetadata("/about/");

export default function AboutPage() { return <><StructuredData value={{ "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${origin}/about/#profile`, url: `${origin}/about/`, mainEntity: { "@id": personId } }}/><LadyInShore/></>; }
