import type { MetadataRoute } from "next";
import { PAGES_MODIFIED, pageImagePath, paperPages, papersOverview, projectPages, projectsOverview } from "@/data/pages";
import { SITE, SITE_MODIFIED } from "@/data/site";
import { shareImagePath, writingPosts } from "@/data/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = SITE_MODIFIED;

  return [
    {
      url: `${SITE}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE}/media/oney-erge-portrait.webp`,
        `${SITE}/media/oney-erge-social.png`,
      ],
    },
    {
      url: `${SITE}/writing/`,
      lastModified: writingPosts[0]?.dateModified ?? lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...[papersOverview, projectsOverview].map((page) => ({
      url: `${SITE}${page.href}`,
      lastModified: PAGES_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...[...paperPages, ...projectPages].map((page) => ({
      ...("video" in page && page.video
        ? { videos: [{ title: page.video.name, description: page.video.description, thumbnail_loc: `${SITE}${page.video.poster}`, content_loc: `${SITE}${page.video.src}` }] }
        : {}),
      url: `${SITE}${page.href}`,
      lastModified: page.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [`${SITE}${pageImagePath(page)}`],
    })),
    ...writingPosts.map((post) => ({
      url: `${SITE}${post.href}`,
      lastModified: post.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [`${SITE}${shareImagePath(post)}`],
    })),
  ];
}
