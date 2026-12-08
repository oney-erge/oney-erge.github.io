"use client";

import { useState } from "react";
import { FEED_PATH, SITE } from "@/data/site";
import styles from "./rss-link.module.css";

/**
 * A feed is meant for a feed reader, and a browser shows it as raw XML. So a click copies the feed's address for the
 * reader to paste; if the clipboard is not available, the link opens the feed as before.
 */
export function RssLink() {
  const [copied, setCopied] = useState(false);
  const url = `${SITE}${FEED_PATH}`;

  return (
    <span className={styles.wrap}>
      <a
        className={styles.link}
        href={FEED_PATH}
        title="Copy the RSS feed address for your feed reader"
        onClick={async (event) => {
          if (!navigator.clipboard) return;
          event.preventDefault();
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 4000);
          } catch {
            window.location.href = FEED_PATH;
          }
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="3.5" cy="12.5" r="1.5" />
          <path d="M2 7.5a6.5 6.5 0 0 1 6.5 6.5M2 3a11 11 0 0 1 11 11" />
        </svg>
        RSS
      </a>
      <span className={styles.note} role="status" aria-live="polite">
        {copied ? "Link copied, paste it into your feed reader" : ""}
      </span>
    </span>
  );
}
