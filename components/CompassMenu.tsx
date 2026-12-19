"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { worlds } from "@/content/worlds";
import { CompassArt } from "./MarineArt";
import { MotionPreference } from "./MotionPreference";

const extras = [
  ["Lady on Shore", "/about"], ["The Pearl Archive", "/pearls"], ["The Drift", "/drift"], ["Pearl Dive", "/play"], ["Contact", "/contact"],
] as const;

export function CompassMenu() {
  const [open, setOpen] = useState(false);
  const [night, setNight] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem("pearl-tide") === "night"; } catch { /* Storage can be unavailable in private browsing. */ }
    document.documentElement.dataset.tide = saved ? "night" : "day";
    const frame = window.requestAnimationFrame(() => setNight(saved));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!open) return;
    const opener = trigger.current;
    panel.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab" && panel.current) {
        const items = [...panel.current.querySelectorAll<HTMLElement>('a, button')];
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", close);
    return () => { window.removeEventListener("keydown", close); opener?.focus(); };
  }, [open]);

  function toggleTide() {
    const next = !night;
    setNight(next);
    document.documentElement.dataset.tide = next ? "night" : "day";
    try { localStorage.setItem("pearl-tide", next ? "night" : "day"); } catch { /* The in-memory preference still works. */ }
  }

  return <>
    <button ref={trigger} className="compass-button" onClick={() => setOpen(true)} aria-label="Open map and accessibility navigation" aria-expanded={open}>
      <CompassArt /> <span>Map</span>
    </button>
    {open && <div className="menu-veil" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="compass-panel" role="dialog" aria-modal="true" aria-label="Cove map" ref={panel}>
        <div className="panel-heading"><p className="kicker">Places beneath the surface</p><button className="round-close" onClick={() => setOpen(false)} aria-label="Close map">×</button></div>
        <nav aria-label="All destinations">
          <Link href="/" onClick={() => setOpen(false)}>Return to the Sea <span>↗</span></Link>
          {worlds.map((world, i) => <Link key={world.id} href={`/worlds/${world.id}`} onClick={() => setOpen(false)}><small>0{i + 1}</small>{world.title}<span>→</span></Link>)}
          <a href="https://www.pearlinglim.com/privatematter" onClick={() => setOpen(false)}><small>06</small>Private Matter<span>→</span></a>
          {extras.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}><small>•</small>{label}<span>→</span></Link>)}
          <Link href="/services/" onClick={() => setOpen(false)}>Work with Pearling<span>→</span></Link>
          <a href="/portfolio/">Portfolio<span>→</span></a>
          <a href="/stalk/">Official links<span>→</span></a>
        </nav>
        <div className="menu-actions">
          <MotionPreference/>
          <button onClick={toggleTide} aria-pressed={night}>{night ? "☼ Day tide" : "◐ Night tide"}</button>
        </div>
        <p className="map-description">Pearl’s Cove contains five primary shells: The Thinker, The Strategist, The Builder, The Storyteller, The Explorer. A pearl-lit reading bell leads to Private Matter. Additional destinations include Lady on Shore, the Pearl Archive, the Drift, Pearl Dive, and Contact.</p>
      </div>
    </div>}
  </>;
}
