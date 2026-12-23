import type { ReactNode } from "react";
import Link from "next/link";
import { getSeries, type WritingPost } from "@/data/writing";
import styles from "./writing-timeline.module.css";

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The title, with the words that a phone leaves out marked. The full title stays in the page. */
function ShortTitle({ post }: { post: WritingPost }) {
  const parts: ReactNode[] = [];
  let rest = post.title;
  for (const words of post.phoneOmits ?? []) {
    const at = rest.indexOf(words);
    if (at < 0) throw new Error(`"${words}" is not in the title "${post.title}"`);
    parts.push(rest.slice(0, at), <span className={styles.notOnPhone} key={words}>{words}</span>);
    rest = rest.slice(at + words.length);
  }
  return <>{parts}{rest}</>;
}

/**
 * Every post on one numbered line, newest at the top, grouped under the month it was published.
 * Each post keeps a fixed number in publication order (the first post is 1), so a new post adds the next number at
 * the top and no other number changes. With showHook, each line also carries the post's one-line summary.
 */
export function WritingByMonth({
  posts,
  showHook = false,
  monthHeading = "h3",
}: {
  posts: WritingPost[];
  showHook?: boolean;
  monthHeading?: "h2" | "h3";
}) {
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
  const MonthHeading = monthHeading;

  return (
    <div className={`${styles.byMonth} ${showHook ? styles.detailed : ""}`}>
      {months.map((group) => (
        <section className={styles.month} key={group.key} aria-labelledby={`month-${group.key}`}>
          <MonthHeading className={styles.monthLabel} id={`month-${group.key}`}>
            <time dateTime={group.key}>{group.label}</time>
            <span className={styles.monthCount}>
              {group.items.length} {group.items.length === 1 ? "article" : "articles"}
            </span>
          </MonthHeading>
          <ol className={styles.rows} reversed start={group.items[0].n}>
            {group.items.map(({ post, n }) => (
              <li key={post.slug}>
                <Link className={styles.row} href={post.href}>
                  <span className={styles.rowNumber} aria-hidden="true">{n}</span>
                  <span className={styles.rowCopy}>
                    <span className={styles.rowHead}>
                      <span className={styles.rowTitle}>{showHook ? post.title : <ShortTitle post={post} />}</span>
                      <span className={styles.rowTime}>{post.readingTime.replace(/ read$/, "")}</span>
                    </span>
                    {showHook && <span className={styles.rowHook}>{post.hook}</span>}
                  </span>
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
