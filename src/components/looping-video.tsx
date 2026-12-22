"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./looping-video.module.css";

/*
 * A silent preview clip that plays in a loop while it is on screen.
 *
 * It also plays when the system asks for reduced motion: Windows sets that preference whenever
 * "Animation effects" are off, and the clips then looked broken. The button gives everyone a way
 * to stop the motion, and a clip that was stopped stays stopped.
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
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Browsers only start a clip on their own when it is muted; React does not write the attribute.
    video.muted = true;
    video.defaultMuted = true;

    let visible = false;
    const start = () => {
      if (visible && !stopped.current && !document.hidden) video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else video.pause();
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(video);

    // Retry when the clip has data, when the tab or a cached page comes back, and on the first
    // touch (phones in low-power mode refuse to start a clip before one).
    video.addEventListener("canplay", start);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pageshow", start);
    window.addEventListener("pointerdown", start, { passive: true });

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", start);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pageshow", start);
      window.removeEventListener("pointerdown", start);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    stopped.current = playing;
    setPlaying(!playing);
    if (playing) video.pause();
    else video.play().catch(() => {});
  };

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
      <button type="button" className={styles.toggle} onClick={toggle} aria-label={playing ? "Pause the clip" : "Play the clip"}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          {playing ? <path d="M5 3.5v9M11 3.5v9" /> : <path d="M5 3.2 12.4 8 5 12.8Z" />}
        </svg>
      </button>
    </>
  );
}
