import { SITE } from "@/data/site";

/** Where a page sits on the site, for search engines: the homepage, then each step down to the page itself. */
export function breadcrumbList(...steps: Array<{ name: string; href: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Oney Erge", href: "/" }, ...steps].map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: `${SITE}${step.href}`,
    })),
  };
}
