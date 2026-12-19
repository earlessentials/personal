import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { TurtleArt } from "@/components/MarineArt";
import { site } from "@/content/site";

export const metadata = {
  title: "Message Sent",
  robots: { index: false, follow: true },
  description: "Your turtle mail is on its way.",
};

export default function ThanksPage() {
  return <InnerPage
    eyebrow="Turtle mail received"
    title="Your message is swimming over."
    intro={`Thank you. Your note has been submitted for delivery to ${site.contactEmail}.`}
    variant="contact"
  >
    <section className="empty-state" aria-labelledby="thanks-title">
      <TurtleArt/>
      <h2 id="thanks-title">The post office has it now.</h2>
      <p>I’ll reply to the email address you left. If you don’t hear back, you can email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> directly.</p>
      <Link href="/">Return to Pearl&apos;s Cove →</Link>
    </section>
  </InnerPage>;
}
