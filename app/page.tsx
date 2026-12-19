import { pageMetadata } from "@/lib/seo";
import { SeaWorld } from "@/components/SeaWorld";

export const metadata = pageMetadata("/");

export default function Home() { return <SeaWorld/>; }
