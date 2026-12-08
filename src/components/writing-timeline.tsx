import Link from "next/link";
import { getSeries, getSeriesParts, type WritingPost } from "@/data/writing";
import styles from "./writing-timeline.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Newest first; parts of a series published together stay in reading order. */
export function newestFirst(posts: WritingPost[]): WritingPost[] {
  return [...posts].sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.part - b.part);
}

/** The publication date as written on the page, read from the ISO string so the time zone cannot shift the day. */
function published(post: WritingPost) {
  const [year, month, day] = post.datePublished.slice(0, 10).split("-").map(Number);
  return { iso: post.datePublished.slice(0, 10), monthDay: `${MONTHS[month - 1]} ${day}`, year: String(year) };
}

/** Published posts as a dated list: when each was written, its series and part, and its reading time. */
export function WritingTimeline({
  posts,
  showHook = false,
  headingLevel = "h3",
}: {
  posts: WritingPost[];
  showHook?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <ol className={styles.list}>
      {posts.map((post) => {
        const series = getSeries(post.seriesId);
        const total = getSeriesParts(post.seriesId).filter((part) => part.status === "published").length;
        const date = published(post);
        return (
          <li key={post.slug}>
            <Link className={styles.item} href={post.href}>
              <time className={styles.date} dateTime={date.iso}>
                <span>{date.monthDay}</span>
                <span>{date.year}</span>
              </time>
              <div className={styles.copy}>
                <Heading className={styles.title}>{post.title}</Heading>
                {showHook && <p className={styles.hook}>{post.hook}</p>}
                <p className={styles.meta}>
                  <span className={styles.series}>{series.collectionLabel}</span>
                  {total > 1 && <> · <span className={styles.nowrap}>Part {post.part} of {total}</span></>}
                  {" · "}<span className={styles.nowrap}>{post.readingTime}</span>
                </p>
              </div>
              <span className={styles.arrow} aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /></svg>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
