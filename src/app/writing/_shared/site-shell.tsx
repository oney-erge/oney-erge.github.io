/* eslint-disable @next/next/no-html-link-for-pages -- static GitHub Pages navigation */
import { SITE_YEAR } from "@/data/site";
import styles from "./article-page.module.css";

/** The header of every page below the homepage, with the link that skips it. */
export function SiteHeader({ skipTo, skipLabel }: { skipTo: string; skipLabel: string }) {
  return (
    <>
      <a className={styles.skipLink} href={skipTo}>{skipLabel}</a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="/">Oney Erge</a>
          <nav aria-label="Primary navigation">
            <a href="/writing/">Writing</a>
            <a href="/#work">Projects</a>
            <a href="/#research">Research</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <a className={styles.brand} href="/">Oney Erge</a>
      <p>Applied AI and physics, research and engineering.</p>
      <p>© {SITE_YEAR} Oney Erge</p>
    </footer>
  );
}
