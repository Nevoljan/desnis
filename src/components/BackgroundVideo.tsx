"use client";

import { useEffect, useRef } from "react";
import { assets } from "@/lib/assets";

/**
 * The night sky behind the hero and the contact page. The poster is the first
 * frame, so the 2 MB film can wait until the page itself has loaded and never
 * competes with the text. It stays a still for people who ask for less motion
 * or less data.
 */
export function BackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) return;

    const play = () => ref.current?.play().catch(() => {});
    if (document.readyState === "complete") {
      play();
      return;
    }
    window.addEventListener("load", play, { once: true });
    return () => window.removeEventListener("load", play);
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={assets.heroVideoPoster}
      className="absolute inset-0 size-full object-cover"
    >
      <source src={assets.heroVideoWebm} type="video/webm" />
      <source src={assets.heroVideoMp4} type="video/mp4" />
    </video>
  );
}
