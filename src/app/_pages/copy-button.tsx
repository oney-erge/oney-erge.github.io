"use client";

import { useState } from "react";
import styles from "./info-page.module.css";

/** Copies a text; when the browser refuses, the text beside it can still be selected. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
      {state === "copied" ? "Copied" : state === "failed" ? "Select the text to copy it" : label}
    </button>
  );
}
