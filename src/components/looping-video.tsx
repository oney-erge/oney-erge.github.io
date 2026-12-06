"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./looping-video.module.css";

// One choice for every loop on the site, kept across visits and shared between tabs.
const STORAGE_KEY = "oneyerge:loops-paused";
const CHANGE_EVENT = "oneyerge:loops-paused-change";

function readPaused(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writePaused(paused: boolean) {
  try {
    if (paused) window.localStorage.setItem(STORAGE_KEY, "1");
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode or storage disabled: the choice holds for this page only.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: paused }));
}

/**
 * A short, muted card loop. It plays on its own, including when the system asks for reduced motion (on Windows that
 * follows "Animation effects", which is often off), and pauses while it is off screen. Every loop has a pause button,
 * as WCAG 2.2.2 asks for moving content, and the choice is remembered for all loops.
 */
export function LoopingVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const visibleRef = useRef(true);
  const [paused, setPaused] = useState(false);

  const sync = useCallback((userPaused: boolean) => {
    const video = videoRef.current;
    if (!video) return;
    if (userPaused || !visibleRef.current) video.pause();
    else video.play().catch(() => {});
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const stored = readPaused();
    setPaused(stored);
    sync(stored);

    const onChange = (event: Event) => {
      const next = (event as CustomEvent<boolean>).detail;
      setPaused(next);
      sync(next);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue === "1";
      setPaused(next);
      sync(next);
    };
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onStorage);

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          visibleRef.current = entry.isIntersecting;
          sync(readPaused());
        },
        { threshold: 0.15 },
      );
      observer.observe(video);
    }

    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onStorage);
      observer?.disconnect();
    };
  }, [sync]);

  const toggle = () => writePaused(!paused);

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        className={className}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        className={styles.toggle}
        onClick={toggle}
        aria-label={paused ? "Play the animations" : "Pause the animations"}
        aria-pressed={paused}
        title={paused ? "Play the animations" : "Pause the animations"}
      >
        {paused ? (
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M5 3.5v9l7.5-4.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <rect x="4" y="3.5" width="2.8" height="9" rx="0.6" fill="currentColor" />
            <rect x="9.2" y="3.5" width="2.8" height="9" rx="0.6" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  );
}
