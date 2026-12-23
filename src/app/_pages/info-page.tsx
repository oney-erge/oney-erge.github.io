/* eslint-disable @next/next/no-html-link-for-pages -- static GitHub Pages navigation */
import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getPaperPage, getProjectPage, pageImagePath, PAPER_LICENSE, papersOverview, projectsOverview, type PaperPage, type ProjectPage } from "@/data/pages";
import { FEED_ALTERNATES, SITE } from "@/data/site";
import { getWritingPost } from "@/data/writing";
import { PostFigures } from "../writing/_shared/post-figures";
import { SiteFooter, SiteHeader } from "../writing/_shared/site-shell";
import article from "../writing/_shared/article-page.module.css";
import "../writing/_shared/article.css";
import { breadcrumbList } from "./breadcrumb";
import { CopyButton } from "./copy-button";
import styles from "./info-page.module.css";

const read = (file: string) => readFileSync(path.join(process.cwd(), "src/app", file), "utf8");

/**
 * The text of a page. `<!-- drawing: post figure -->` is replaced by the drawing of that post's figure
 * (named by the id of its caption), so a drawing exists only once and each page writes its own caption.
 */
function readBody(folder: string) {
  return read(`${folder}/article.html`).replace(/<!-- drawing: (\S+) (\S+) -->/g, (_, slug: string, id: string) => {
    const figure = new RegExp(`<figure class="[^"]*" aria-labelledby="${id}">([\\s\\S]*?)<figcaption`).exec(read(`writing/${slug}/article.html`));
    if (!figure) throw new Error(`${folder}/article.html: no figure ${id} in ${slug}.`);
    return figure[1];
  });
}

type Item = Record<string, unknown>;

/** The items a page describes to search engines, with its place on the site. */
function JsonLd({ parent, page, name, items }: { parent: { name: string; href: string }; page: { href: string }; name: string; items: Item[] }) {
  const data = { "@context": "https://schema.org", "@graph": [...items, breadcrumbList(parent, { name, href: page.href })] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const author = { "@type": "Person", "@id": `${SITE}/#person`, name: "Oney Erge", url: `${SITE}/` };

function baseMetadata(page: PaperPage | ProjectPage, name: string, type: "article" | "website"): Metadata {
  return {
    title: page.searchTitle,
    description: page.description,
    alternates: { canonical: page.href, ...FEED_ALTERNATES },
    keywords: page.keywords,
    openGraph: {
      title: page.searchTitle,
      description: page.description,
      type,
      url: page.href,
      siteName: "Oney Erge",
      images: [{ url: pageImagePath(page), width: 1200, height: 630, alt: name, type: "image/png" }],
    },
    twitter: { card: "summary_large_image", title: page.searchTitle, description: page.description, images: [pageImagePath(page)] },
  };
}

/** The labels that Google Scholar reads (https://scholar.google.com/intl/en/scholar/inclusion.html). */
export function paperMetadata(slug: string): Metadata {
  const paper = getPaperPage(slug);
  const base = baseMetadata(paper, paper.title, "article");
  return {
    ...base,
    authors: [{ name: "Oney Erge", url: `${SITE}/` }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: paper.datePublished, modifiedTime: paper.dateModified, authors: [`${SITE}/`] },
    other: {
      citation_title: paper.title,
      citation_author: "Erge, Oney",
      citation_publication_date: paper.scholarDate,
      citation_publisher: "Zenodo",
      citation_doi: paper.doi,
      citation_language: "en",
      citation_keywords: paper.keywords.join("; "),
      citation_abstract_html_url: `${SITE}${paper.href}`,
      citation_pdf_url: `${SITE}${paper.pdf}`,
    },
  };
}

export function projectMetadata(slug: string): Metadata {
  const project = getProjectPage(slug);
  return baseMetadata(project, project.name, "website");
}

function Actions({ page }: { page: PaperPage | ProjectPage }) {
  return (
    <p className={styles.actions}>
      {page.actions.map((action) => <a key={action.href} href={action.href}>{action.label}</a>)}
    </p>
  );
}

type Card = { href: string; kind: string; title: string; text?: string };

const postCard = (slug: string): Card => {
  const post = getWritingPost(slug);
  return { href: post.href, kind: `Post, ${post.readingTime}`, title: post.title, text: post.hook };
};

function Cards({ id, title, cards }: { id: string; title: string; cards: Card[] }) {
  return (
    <section className={`wide ${styles.cards}`} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div>
        {cards.map((card) => (
          <a key={card.href} className={article.seriesCard} href={card.href}>
            <span>{card.kind}</span>
            <strong>{card.title}</strong>
            {card.text && <small>{card.text}</small>}
          </a>
        ))}
      </div>
    </section>
  );
}

export function Shell({ trail, children }: { trail: ReactNode; children: ReactNode }) {
  return (
    <>
      <SiteHeader skipTo="#post-root" skipLabel="Skip to content" />
      <main className={article.main}>
        <div className={`${article.layout} ${styles.layout}`}>
          <div className={article.column}>
            <nav className={article.seriesBar} aria-label="Section"><span className={article.seriesName}>{trail}</span></nav>
            <article className="post" id="post-root">{children}</article>
          </div>
        </div>
        <PostFigures />
      </main>
      <SiteFooter />
    </>
  );
}

export function PaperPageView({ slug }: { slug: string }) {
  const paper = getPaperPage(slug);
  const url = `${SITE}${paper.href}`;
  const doiUrl = `https://doi.org/${paper.doi}`;
  const year = paper.scholarDate.slice(0, 4);
  const citation = `O. Erge. ${year}. “${paper.title}.” Preprint, Zenodo. doi:${paper.doi}.`;
  const bibtex = `@misc{${paper.bibtexKey},
  author    = {Erge, Oney},
  title     = {{${paper.title}}},
  year      = {${year}},
  publisher = {Zenodo},
  doi       = {${paper.doi}},
  url       = {${doiUrl}}
}`;

  return (
    <Shell trail={<><a href={papersOverview.href}>{papersOverview.name}</a> <span aria-hidden="true">/</span> Preprint</>}>
      <JsonLd
        parent={papersOverview}
        page={paper}
        name={paper.title}
        items={[{
          "@type": "ScholarlyArticle",
          "@id": `${url}#paper`,
          headline: paper.title,
          name: paper.title,
          abstract: paper.abstract,
          description: paper.description,
          url,
          mainEntityOfPage: url,
          image: `${SITE}${pageImagePath(paper)}`,
          author,
          publisher: { "@type": "Organization", name: "Zenodo", url: "https://zenodo.org/" },
          datePublished: paper.datePublished,
          dateModified: paper.dateModified,
          identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi },
          sameAs: [doiUrl],
          license: PAPER_LICENSE.href,
          isAccessibleForFree: true,
          inLanguage: "en",
          keywords: paper.keywords,
          encoding: { "@type": "MediaObject", contentUrl: `${SITE}${paper.pdf}`, encodingFormat: "application/pdf" },
        }]}
      />
      <header className="col hero">
        <h1 className={styles.paperTitle}>{paper.title}</h1>
        <p className={`byline ${styles.author}`}>
          <a href="/">Oney Erge</a><time dateTime={paper.scholarDate.replaceAll("/", "-")}>{paper.dateLabel}</time><span>Preprint</span><a href={PAPER_LICENSE.href}>{PAPER_LICENSE.label}</a>
        </p>
        <p className="deck">{paper.deck}</p>
        <Actions page={paper} />
      </header>
      <section className={`col prose ${styles.abstract}`} aria-labelledby="h-abstract">
        <h2 id="h-abstract">Abstract</h2>
        <p>{paper.abstract}</p>
      </section>
      <div dangerouslySetInnerHTML={{ __html: readBody(`papers/${slug}`) }} />
      <section className="col prose" aria-labelledby="h-cite">
        <h2 id="h-cite">How to Cite</h2>
        <p>{citation.split(`doi:${paper.doi}`)[0]}<a href={doiUrl}>doi:{paper.doi}</a>.</p>
        <pre className="code"><code>{bibtex}</code></pre>
        <CopyButton text={bibtex} label="Copy BibTeX" />
      </section>
      <Cards id="h-posts" title="Related Posts" cards={paper.posts.map(postCard)} />
    </Shell>
  );
}

export function ProjectPageView({ slug }: { slug: string }) {
  const project = getProjectPage(slug);
  const url = `${SITE}${project.href}`;
  const body = readBody(`projects/${slug}`);
  const video = project.video;
  return (
    <Shell trail={<><a href={projectsOverview.href}>{projectsOverview.name}</a> <span aria-hidden="true">/</span> {project.field}</>}>
      <JsonLd
        parent={projectsOverview}
        page={project}
        name={project.name}
        items={[{
          "@id": `${url}#project`,
          name: project.name,
          description: project.description,
          url,
          mainEntityOfPage: url,
          image: `${SITE}${pageImagePath(project)}`,
          author,
          dateModified: project.dateModified,
          isAccessibleForFree: true,
          keywords: project.keywords,
          ...project.schema,
        }, ...(video ? [{
          "@type": "VideoObject",
          "@id": `${url}#video`,
          name: video.name,
          description: video.description,
          thumbnailUrl: `${SITE}${video.poster}`,
          contentUrl: `${SITE}${video.src}`,
          uploadDate: video.uploadDate,
          duration: video.duration,
          about: { "@id": `${url}#project` },
        }] : [])]}
      />
      <header className="col hero">
        <h1>{project.name}</h1>
        <p className="deck">{project.deck}</p>
        <p className="byline">{project.facts.map((fact) => <span key={fact}>{fact}</span>)}</p>
        <Actions page={project} />
      </header>
      <div dangerouslySetInnerHTML={{ __html: body }} />
      {project.papers && (
        <Cards id="h-papers" title="Papers" cards={project.papers.map((item) => {
          const paper = getPaperPage(item);
          return { href: paper.href, kind: `Preprint, ${paper.scholarDate.slice(0, 4)}`, title: paper.title };
        })} />
      )}
      {project.posts.length > 0 && <Cards id="h-posts" title="Related Posts" cards={project.posts.map(postCard)} />}
    </Shell>
  );
}
