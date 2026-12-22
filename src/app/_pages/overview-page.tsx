/* eslint-disable @next/next/no-html-link-for-pages -- static GitHub Pages navigation */
import type { Metadata } from "next";
import { FEED_ALTERNATES, SITE } from "@/data/site";
import { PAGES_MODIFIED } from "@/data/pages";
import { breadcrumbList } from "./breadcrumb";
import { Shell } from "./info-page";
import styles from "./overview-page.module.css";

/** A page that lists the papers or the projects. */
export type Overview = {
  href: string;
  name: string;
  /** Title for search results and link previews. */
  searchTitle: string;
  description: string;
  intro: string;
};

type Entry = {
  kind: string;
  title: string;
  text?: string;
  /** Links of the entry; the first one is also the link of its title. */
  links: Array<{ label: string; href: string }>;
};

export type EntryGroup = { title?: string; entries: Entry[]; more?: { label: string; href: string } };

export function overviewMetadata(page: Overview): Metadata {
  const title = `${page.searchTitle} | Oney Erge`;
  const images = ["/media/oney-erge-social.png"];
  return {
    title: page.searchTitle,
    description: page.description,
    alternates: { canonical: page.href, ...FEED_ALTERNATES },
    openGraph: { title, description: page.description, type: "website", url: page.href, siteName: "Oney Erge", images },
    twitter: { card: "summary_large_image", title, description: page.description, images },
  };
}

const absolute = (href: string) => (href.startsWith("/") ? `${SITE}${href}` : href);

export function OverviewPageView({ page, groups }: { page: Overview; groups: EntryGroup[] }) {
  const url = `${SITE}${page.href}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        name: `${page.name} by Oney Erge`,
        description: page.description,
        url,
        dateModified: PAGES_MODIFIED,
        author: { "@type": "Person", "@id": `${SITE}/#person`, name: "Oney Erge", url: `${SITE}/` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: groups.flatMap((group) => group.entries).map((entry, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: entry.title,
            url: absolute(entry.links[0].href),
          })),
        },
      },
      breadcrumbList({ name: page.name, href: page.href }),
    ],
  };

  return (
    <Shell trail={<><a href="/">Oney Erge</a> <span aria-hidden="true">/</span> {page.name}</>}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <header className="col hero">
        <h1>{page.name}</h1>
        <p className="deck">{page.intro}</p>
      </header>
      {groups.map((group, index) => {
        const Title = group.title ? "h3" : "h2";
        return (
          <section key={group.title ?? index} className={`col ${styles.group}`}>
            {group.title && <h2 className={styles.groupTitle}>{group.title}</h2>}
            <ul className={styles.entries}>
              {group.entries.map((entry) => (
                <li key={entry.title}>
                  <p className={styles.kind}>{entry.kind}</p>
                  <Title className={styles.title}><a href={entry.links[0].href}>{entry.title}</a></Title>
                  {entry.text && <p className={styles.text}>{entry.text}</p>}
                  {entry.links.length > 1 && (
                    <p className={styles.links}>
                      {entry.links.map((link) => <a key={link.href} href={link.href} aria-label={`${link.label}: ${entry.title}`}>{link.label}</a>)}
                    </p>
                  )}
                </li>
              ))}
            </ul>
            {group.more && <p className={styles.more}><a href={group.more.href}>{group.more.label}</a></p>}
          </section>
        );
      })}
    </Shell>
  );
}
