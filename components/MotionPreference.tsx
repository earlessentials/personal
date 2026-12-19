"use client";
import { useEffect, useState } from "react";

export function MotionPreference() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      let preference: string | null = null;
      try { preference = localStorage.getItem("pearl-motion"); } catch { /* Optional device preference. */ }
      const next = preference === "paused" || (preference !== "running" && media.matches);
      setPaused(next);
      document.documentElement.dataset.motion = next ? "paused" : "running";
      document.querySelectorAll<HTMLVideoElement>('video[aria-hidden="true"]').forEach((video) => { video.autoplay = !next; if (next) video.pause(); });
    };
    const frame = requestAnimationFrame(update);
    const synchronize = (event: Event) => setPaused((event as CustomEvent<boolean>).detail);
    media.addEventListener("change", update);
    window.addEventListener("pearl-motion-change", synchronize);
    return () => { cancelAnimationFrame(frame); media.removeEventListener("change", update); window.removeEventListener("pearl-motion-change", synchronize); };
  }, []);
  function toggle() {
    const next = !paused;
    setPaused(next);
    document.documentElement.dataset.motion = next ? "paused" : "running";
    try { localStorage.setItem("pearl-motion", next ? "paused" : "running"); } catch { /* Optional device preference. */ }
    window.dispatchEvent(new CustomEvent("pearl-motion-change", { detail: next }));
    document.querySelectorAll<HTMLVideoElement>('video[aria-hidden="true"]').forEach((video) => {
      video.autoplay = !next;
      if (next) video.pause(); else void video.play().catch(() => {});
    });
  }
  return <button onClick={toggle} aria-pressed={paused}>{paused ? "Resume ambient motion" : "Pause ambient motion"}</button>;
}
