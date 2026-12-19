import { notFound } from "next/navigation";
import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { StructuredData } from "@/components/StructuredData";
import { professionalServices } from "@/content/professional";
import { origin, pageMetadata, personId } from "@/lib/seo";

export function generateStaticParams() { return professionalServices.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return pageMetadata(`/services/${(await params).slug}/`);
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const entry = professionalServices.find((item) => item.slug === slug);
  if (!entry) notFound();
  const url = `${origin}/services/${slug}/`;
  return <InnerPage eyebrow="Ways to work together · Pearling Lim" title={entry.title} intro={entry.intro}>
    <StructuredData value={{ "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`, name: entry.title, description: entry.description, url, provider: { "@id": personId }, areaServed: [{ "@type": "Country", name: "Singapore" }, { "@type": "Place", name: "Global English-speaking market" }] }}/>
    <section><h2>What the work is for</h2><p>{entry.description}</p><p>{entry.fit}</p></section>
    <section><h2>What we can discuss</h2><ul>{entry.scope.map((item) => <li key={item}>{item}</li>)}</ul><p>Scope, timing and fees are agreed around the brief.</p></section>
    <section><h2>The thinking and the work</h2><p>{entry.evidence}</p><p><a href="/portfolio/">Explore the portfolio →</a></p><p><a href={entry.related}>{entry.relatedLabel} →</a></p></section>
    <section><h2>Singapore and international briefs</h2><p>For projects aimed at Singapore or a global English-speaking audience, include your market, audience and time zone in the brief so we can discuss fit.</p></section>
    <section><h2>Start with the useful details</h2><p>{entry.brief}</p><p><Link href="/services/">Send a collaboration brief →</Link></p></section>
    <nav aria-label="Related services"><h2>Other ways to work together</h2><ul>{professionalServices.filter((item) => item.slug !== slug).map((item) => <li key={item.slug}><Link href={`/services/${item.slug}/`}>{item.title}</Link></li>)}</ul><a href="/stalk/">Pearling’s official links →</a></nav>
  </InnerPage>;
}
