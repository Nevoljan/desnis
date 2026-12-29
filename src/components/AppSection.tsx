"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { VideoLightbox } from "./VideoLightbox";
import { flowHover } from "@/components/ui/flow-hover-button";
import { assets } from "@/lib/assets";
import styles from "./AppSection.module.css";

const TAGS = [
  { name: "Home feed", seek: 4.6 },
  { name: "Member directory", seek: 7.8 },
  { name: "Direct chat", seek: 12.2 },
  { name: "Events & payments", seek: 17.0 },
  { name: "Business listings", seek: 23.8 },
];

// What the film shows, in seconds. `tag` lights up the matching tag.
// `fill` zooms the film so the app's screen fills the iPhone; the logo and
// chat shots use the film's full width, so they stay uncropped instead.
// Every cut between the two lands on black. Re-cutting the video means
// updating these times and the `seek` values above.
const TIMELINE = [
  { from: 0, tag: -1, fill: true },
  { from: 2.15, tag: -1, fill: false },
  { from: 4.2, tag: 0, fill: true },
  { from: 7.7, tag: 1, fill: true },
  { from: 12.0, tag: 2, fill: false },
  { from: 16.85, tag: 3, fill: true },
  { from: 19.15, tag: 2, fill: false },
  { from: 23.5, tag: 4, fill: true },
  { from: 27.7, tag: -1, fill: false },
];

// Skips the empty first half second.
const LOOP_START = 0.5;

const HOME_LEAD =
  "We design, build, and launch iPhone apps end to end. Outliers is the members app we made for Lukas Pakter, who you just heard from.";

/** `lead` replaces the homepage text, which points back at the testimonials above it. */
export function AppSection({ lead = HOME_LEAD }: { lead?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const holdAutoplay = useRef(false);
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);

  const play = useCallback(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  // Play only while the section is on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // With reduced motion the film waits until a tag is clicked.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      holdAutoplay.current = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!holdAutoplay.current) play();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [play]);

  // Keep the tags and the zoom in step with the film.
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const video = videoRef.current;
      if (video) {
        const shot = TIMELINE.findLast((s) => video.currentTime >= s.from) ?? TIMELINE[0];
        video.dataset.fill = String(shot.fill);
        setActive(shot.tag);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const showScreen = (index: number) => {
    const video = videoRef.current;
    if (!video) return;
    holdAutoplay.current = false;
    video.currentTime = TAGS[index].seek;
    setActive(index);
    play();
  };

  // The phone's silent loop waits behind the lightbox while the full film plays.
  const openPromo = () => {
    videoRef.current?.pause();
    setPromoOpen(true);
  };

  const closePromo = useCallback(() => {
    setPromoOpen(false);
    if (!holdAutoplay.current) play();
  }, [play]);

  return (
    <section id="ios-apps" className={styles.section}>
      <Container>
        <Reveal>
          <div className={styles.card}>
            <div className={styles.copy}>
              <h2 className={styles.heading}>
                We build iOS apps.
                <br />
                This one took <span className={`font-serif italic ${styles.serif}`}>30 days</span>.
              </h2>
              <p className={`text-lg font-light leading-7 text-white/65 ${styles.lead}`}>{lead}</p>
              <ul className={styles.tags} aria-label="What we built for Outliers">
                {TAGS.map((tag, index) => (
                  <li key={tag.name}>
                    <button
                      type="button"
                      className={styles.tag}
                      data-active={active === index}
                      onClick={() => showScreen(index)}
                    >
                      {tag.name}
                    </button>
                  </li>
                ))}
              </ul>
              <div className={styles.actions}>
                <Link
                  href="/contact"
                  className={flowHover("dark", "rounded-xl px-6 py-3 text-base tracking-[-0.32px]")}
                >
                  Start your app
                </Link>
              </div>
            </div>

            <div className={styles.stage}>
              <div className={styles.phone}>
                <div className={styles.screen}>
                  <video
                    ref={videoRef}
                    className={styles.video}
                    data-fill="true"
                    src={assets.outliersApp}
                    poster={assets.outliersAppPoster}
                    muted
                    playsInline
                    preload="none"
                    aria-label="Outliers iOS app: home, members, chat, events, and business screens"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={(event) => {
                      event.currentTarget.currentTime = LOOP_START;
                      play();
                    }}
                  />
                  <span className={styles.island} aria-hidden="true" />
                </div>
              </div>
              {/* The whole phone opens the film; the pill says so. */}
              <button type="button" className={styles.watch} onClick={openPromo}>
                <span className={styles.pill}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch with sound
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </Container>

      {promoOpen && (
        <VideoLightbox
          src={assets.outliersPromo}
          label="Outliers app film"
          portrait
          onClose={closePromo}
        />
      )}
    </section>
  );
}
