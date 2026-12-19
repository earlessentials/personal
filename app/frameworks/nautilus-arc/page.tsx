import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { StructuredData } from "@/components/StructuredData";
import { nautilusChambers } from "@/content/professional";
import { origin, personId, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/frameworks/nautilus-arc/");
export default function NautilusArcPage() {
  return <InnerPage eyebrow="An instrument from The Storyteller · by Pearling Lim" title="The Nautilus Arc" intro="A transformation story in expanding chambers.">
    <StructuredData value={{ "@context": "https://schema.org", "@type": "Article", headline: "The Nautilus Arc", description: "A framework for structuring a transformation story as expanding chambers, where the theme repeats at ever-higher stakes.", author: { "@id": personId }, mainEntityOfPage: `${origin}/frameworks/nautilus-arc/`, inLanguage: "en" }}/>
    <section><h2>The problem it solves</h2><p>The Nautilus Arc is Pearling Lim’s framework for structuring a transformation story as expanding chambers, where the theme repeats at ever-higher stakes.</p><p>Transformation can feel like the same lesson returning at a larger scale. The chambers make that return visible, from the ordinary beginning to the consequences of a new choice.</p></section>
    <section><h2>The five chambers</h2><ol>{nautilusChambers.map(([name, description, voice]) => <li key={name}><h3>{name}</h3><p>{description}.</p><blockquote>{voice}</blockquote></li>)}</ol></section>
    <section><h2>The echo that holds it together</h2><p>The theme of Chamber 1 returns in Chamber 4, just larger. That echo is what makes a story feel whole rather than merely finished.</p><p>Use the chambers to examine a transformation narrative: what was normal, what stopped fitting, what changed, and how the original theme returns with wider consequences?</p></section>
    <section><h2>Keep exploring</h2><p><Link href="/worlds/storyteller/#nautilus-title">See the framework inside The Storyteller →</Link></p><p><Link href="/services/copywriting-brand-strategy/">Discuss a brand story →</Link></p><p>Created by <Link href="/about/">Pearling Lim</Link>. Share this public reference by linking to this page.</p></section>
  </InnerPage>;
}
