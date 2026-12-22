"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./article-page.module.css";

export type TocItem = { id: string; label: string };

/** The sections of a post beside the text on wide screens, and the reading progress under the header. */
export function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.getElementById("post-root");
      if (!article) return;
      const box = article.getBoundingClientRect();
      const distance = box.height - window.innerHeight * 0.75;
      const read = distance > 0 ? Math.min(1, Math.max(0, -box.top / distance)) : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${read})`;

      let current: string | null = null;
      for (const item of items) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top <= window.innerHeight * 0.3) current = item.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <>
      <div className={styles.progress} aria-hidden="true"><div ref={bar} /></div>
      <nav className={styles.toc} aria-label="On this page">
        <p>On this page</p>
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
