import type { Metadata } from "next";
import Link from "next/link";
import { FEED_ALTERNATES, SITE, SITE_YEAR } from "@/data/site";
import { RssLink } from "@/components/rss-link";
import { WritingByMonth } from "@/components/writing-timeline";
import { WRITING_DESCRIPTION as DESCRIPTION, shareImagePath, writingPosts } from "@/data/writing";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Writing",
  description: DESCRIPTION,
  alternates: { canonical: "/writing/", ...FEED_ALTERNATES },
  openGraph: {
    title: "Writing | Oney Erge",
    description: DESCRIPTION,
    type: "website",
    url: "/writing/",
    images: ["/media/oney-erge-social.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing | Oney Erge",
    description: DESCRIPTION,
    images: ["/media/oney-erge-social.png"],
  },
};

export default function WritingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE}/writing/#blog`,
    name: "Writing by Oney Erge",
    description: DESCRIPTION,
    url: `${SITE}/writing/`,
    author: { "@id": `${SITE}/#person` },
    blogPost: writingPosts.map((post) => ({
      "@type": "TechArticle",
      "@id": `${SITE}${post.href}#article`,
      position: post.part,
      headline: post.title,
      description: post.description,
      url: `${SITE}${post.href}`,
      image: `${SITE}${shareImagePath(post)}`,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      keywords: post.tags,
      author: { "@id": `${SITE}/#person` },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <a className={styles.skipLink} href="#all-writing">Skip to all writing</a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/">Oney Erge</Link>
          <nav aria-label="Primary navigation">
            <Link className={styles.active} href="/writing/" aria-current="page">Writing</Link>
            <Link href="/#work">Projects</Link>
            <Link href="/#research">Research</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
        </div>
      </header>

      <main className={styles.page}>
        <header className={styles.hero}>
          <h1>Writing</h1>
          <p className={styles.heroIntro}>Here are some short blogs I wrote on the topics I am interested in.</p>
          <div className={styles.heroMeta}><span>{writingPosts.length} articles, newest first</span><RssLink /></div>
        </header>

        <div className={styles.archive} id="all-writing">
          <WritingByMonth posts={writingPosts} showHook monthHeading="h2" />
        </div>
      </main>

      <footer className={styles.footer}>
        <Link className={styles.brand} href="/">Oney Erge</Link>
        <p>© {SITE_YEAR} Oney Erge</p>
      </footer>
    </>
  );
}
