import type { Metadata } from "next";
import { LadyInShore } from "@/components/LadyInShore";
import "./shore.css";

export const metadata: Metadata = {
  title: "Lady on Shore",
  description: "Meet Pearling Lim, brand strategist and copywriter.",
  alternates: { canonical: "https://pearlinglim.com/about/" },
};

export default function LadyInShorePage() { return <LadyInShore/>; }
