import { pageMetadata } from "@/lib/seo";
import { LadyInShore } from "@/components/LadyInShore";
import "../lady-in-shore/shore.css";

export const metadata = pageMetadata("/about/");

export default function AboutPage() { return <LadyInShore/>; }
