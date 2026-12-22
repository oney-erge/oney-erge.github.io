/* eslint-disable @next/next/no-html-link-for-pages -- static GitHub Pages navigation */
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { FEED_ALTERNATES, SITE, SITE_YEAR } from "@/data/site";
import { getSeries, getSeriesParts, getWritingPost, shareImagePath, type WritingPost } from "@/data/writing";
import { ArticleToc, type TocItem } from "./article-toc";
import { PostFigures } from "./post-figures";
import "./article.css";
import styles from "./article-page.module.css";

/* Each post's text lives in its own article.html (shared with the standalone artifact build).
   It is read per render so `next dev` picks up edits; the static export reads it once at build time. */
function readArticle(slug: string) {
  return readFileSync(path.join(process.cwd(), "src/app/writing", slug, "article.html"), "utf8");
}

/** Plain text of the article's video transcript (<details class="transcript">), if it has one. */
function videoTranscript(html: string) {
  const block = /<details class="transcript">([\s\S]*?)<\/details>/.exec(html)?.[1];
  if (!block) return undefined;
  return [...block.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map((match) => match[1].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim())
    .join(" ");
}

/** The sections of a post, from the ids of its h2 headings. */
function articleSections(html: string): TocItem[] {
  return [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((match) => ({
    id: match[1],
    label: match[2].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim(),
  }));
}

export function articleMetadata(slug: string, keywords: string[]): Metadata {
  const post = getWritingPost(slug);
  const title = post.searchTitle ?? post.title;
  return {
    title,
    description: post.description,
    alternates: { canonical: post.href, ...FEED_ALTERNATES },
    keywords,
    openGraph: {
      title,
      description: post.description,
      type: "article",
      url: post.href,
      siteName: "Oney Erge",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [`${SITE}/`],
      tags: post.tags,
      images: [{ url: shareImagePath(post), width: 1200, height: 630, alt: post.title, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: [shareImagePath(post)],
    },
  };
}

function PartLink({ post, current }: { post: WritingPost; current: boolean }) {
  const label = String(post.part);
  const accessibleLabel = `${getSeries(post.seriesId).itemLabel} ${post.part}: ${post.title}`;
  if (current) return <span className={styles.partCurrent} aria-current="page" aria-label={accessibleLabel}>{label}</span>;
  if (post.status !== "published") return <span className={styles.partUpcoming} title="Coming soon" aria-label={accessibleLabel}>{label}</span>;
  return <a className={styles.partLink} href={post.href} title={post.title} aria-label={accessibleLabel}>{label}</a>;
}

function SeriesBar({ post }: { post: WritingPost }) {
  const series = getSeries(post.seriesId);
  const parts = getSeriesParts(post.seriesId);
  const collection = series.collectionLabel;
  return (
    <nav className={styles.seriesBar} aria-label={`${series.title}, part ${post.part} of ${parts.length}`}>
      <span className={styles.seriesName}><a href="/writing/">Writing</a> <span aria-hidden="true">/</span> {collection}</span>
      <span className={styles.seriesParts}>
        {parts.map((part) => <PartLink key={part.slug} post={part} current={part.slug === post.slug} />)}
      </span>
    </nav>
  );
}

function SeriesFooter({ post }: { post: WritingPost }) {
  const parts = getSeriesParts(post.seriesId);
  const index = parts.findIndex((part) => part.slug === post.slug);
  const previous = index > 0 ? parts[index - 1] : undefined;
  const next = index < parts.length - 1 ? parts[index + 1] : undefined;
  const collection = getSeries(post.seriesId).itemLabel;
  const card = (target: WritingPost, direction: "Previous" | "Next") =>
    target.status === "published" ? (
      <a className={styles.seriesCard} href={target.href} data-direction={direction.toLowerCase()}>
        <span>{direction} · {collection} {target.part}</span>
        <strong>{target.title}</strong>
        <small>{target.hook}</small>
      </a>
    ) : (
      <div className={`${styles.seriesCard} ${styles.seriesCardUpcoming}`} data-direction={direction.toLowerCase()}>
        <span>{direction} · {collection} {target.part} · coming soon</span>
        <strong>{target.title}</strong>
        <small>{target.hook}</small>
      </div>
    );

  if (!previous && !next) return null;
  return (
    <nav className={styles.seriesFooter} aria-label="Series navigation">
      {previous ? card(previous, "Previous") : <span />}
      {next ? card(next, "Next") : <span />}
    </nav>
  );
}

export function ArticlePage({ slug, about }: { slug: string; about: string[] }) {
  const post = getWritingPost(slug);
  const series = getSeries(post.seriesId);
  const canonical = `${SITE}${post.href}`;
  const html = readArticle(slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${canonical}#article`,
    headline: post.title,
    ...(post.searchTitle ? { alternativeHeadline: post.searchTitle } : {}),
    description: post.description,
    url: canonical,
    image: `${SITE}${shareImagePath(post)}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { "@id": `${SITE}/#person` },
    mainEntityOfPage: canonical,
    isPartOf: [
      { "@id": `${SITE}/writing/#blog` },
      { "@type": "CreativeWorkSeries", name: series.title, url: `${SITE}/writing/#series-${series.id}` },
    ],
    position: post.part,
    keywords: post.tags,
    about,
    ...(post.video
      ? {
          video: {
            "@type": "VideoObject",
            name: post.video.name,
            description: post.video.description,
            thumbnailUrl: `${SITE}${post.video.poster}`,
            contentUrl: `${SITE}${post.video.src}`,
            uploadDate: post.video.uploadDate,
            duration: post.video.duration,
            transcript: videoTranscript(html),
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <a className={styles.skipLink} href="#post-root">Skip to article</a>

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

      <main className={styles.main}>
        <div className={styles.layout}>
          <div className={styles.column}>
            <SeriesBar post={post} />
            <div dangerouslySetInnerHTML={{ __html: html }} />
            <SeriesFooter post={post} />
          </div>
          <ArticleToc items={articleSections(html)} />
        </div>
        <PostFigures />
      </main>

      <footer className={styles.footer}>
        <a className={styles.brand} href="/">Oney Erge</a>
        <p>Applied AI and physics, research and engineering.</p>
        <p>© {SITE_YEAR} Oney Erge</p>
      </footer>
    </>
  );
}
