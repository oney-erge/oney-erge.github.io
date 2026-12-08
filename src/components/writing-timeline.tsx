import Link from "next/link";
import { getSeries, getSeriesParts, type WritingPost } from "@/data/writing";
import styles from "./writing-timeline.module.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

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

/**
 * The home page list: every post on one line, newest at the top, grouped under the month it was published.
 * Each post keeps a fixed number in publication order (the first post is 1), so a new post adds the next number at
 * the top and no other number changes.
 */
export function WritingByMonth({ posts }: { posts: WritingPost[] }) {
  const numbered = [...posts]
    .sort((a, b) => a.datePublished.localeCompare(b.datePublished) || a.part - b.part)
    .map((post, i) => ({ post, n: i + 1 }))
    .reverse();

  const months: { key: string; label: string; items: { post: WritingPost; n: number }[] }[] = [];
  for (const item of numbered) {
    const key = item.post.datePublished.slice(0, 7);
    const last = months[months.length - 1];
    if (last && last.key === key) last.items.push(item);
    else {
      const [year, month] = key.split("-").map(Number);
      months.push({ key, label: `${MONTH_NAMES[month - 1]} ${year}`, items: [item] });
    }
  }

  return (
    <div className={styles.byMonth}>
      {months.map((group) => (
        <section className={styles.month} key={group.key} aria-labelledby={`month-${group.key}`}>
          <h3 className={styles.monthLabel} id={`month-${group.key}`}>
            <time dateTime={group.key}>{group.label}</time>
            <span className={styles.monthCount}>
              {group.items.length} {group.items.length === 1 ? "article" : "articles"}
            </span>
          </h3>
          <ol className={styles.rows} reversed start={group.items[0].n}>
            {group.items.map(({ post, n }) => (
              <li key={post.slug}>
                <Link className={styles.row} href={post.href}>
                  <span className={styles.rowNumber} aria-hidden="true">{n}</span>
                  <span className={styles.rowTitle}>{post.title}</span>
                  <span className={styles.tag} data-series={post.seriesId}>
                    {getSeries(post.seriesId).collectionLabel}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
