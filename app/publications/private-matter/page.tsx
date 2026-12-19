import { InnerPage } from "@/components/InnerPage";
import { StructuredData } from "@/components/StructuredData";
import { origin, personId, pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("/publications/private-matter/");
export default function PrivateMatterOverview() {
  return <InnerPage eyebrow="Independent publishing · Pearling Lim" title="Private Matter" intro="Ideas worth sitting with.">
    <StructuredData value={{ "@context": "https://schema.org", "@type": "CreativeWorkSeries", name: "Private Matter", url: `${origin}/publications/private-matter/`, creator: { "@id": personId }, description: "An independent long-form publication by Pearling Lim, with public writing and member access." }}/>
    <section><h2>A publication for the longer thought</h2><p>Private Matter is an independent publication by Pearling Lim. It is a place for long-form writing about ideas that feel personal, complicated or worth staying with.</p><p>The publication includes public writing and writing that requires reader access. Visit the publication to explore what is available and see current access options.</p></section>
    <section><h2>Find your way in</h2><p><a href="/privatematter/">Explore Private Matter →</a></p><p><a href="https://heypearling.gumroad.com/l/privatematter">View international access options →</a></p><p>Member articles and media remain in the publication’s protected reading experience.</p></section>
    <nav aria-label="More by Pearling"><a href="/portfolio/">Publishing portfolio →</a><br/><a href="/stalk/">Official links →</a></nav>
  </InnerPage>;
}
