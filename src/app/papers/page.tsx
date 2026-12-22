import { OverviewPageView, overviewMetadata } from "../_pages/overview-page";
import { paperPages, papersOverview } from "@/data/pages";
import { earlierPapers } from "@/data/publications";

export const metadata = overviewMetadata(papersOverview);

export default function PapersPage() {
  return (
    <OverviewPageView
      page={papersOverview}
      groups={[
        {
          title: "Large Language Models",
          entries: paperPages.map((paper) => ({
            kind: `Preprint, ${paper.scholarDate.slice(0, 4)}`,
            title: paper.title,
            text: paper.deck,
            links: [{ label: "Abstract", href: paper.href }, ...paper.actions],
          })),
        },
        {
          title: "Physics and Data-Driven Modeling",
          entries: earlierPapers.map((paper) => ({
            kind: `${paper.venue}, ${paper.year}`,
            title: paper.title,
            links: [{ label: "Paper", href: paper.href }],
          })),
          more: { label: "My other papers on Google Scholar", href: "https://scholar.google.com/citations?user=x0tT7L4AAAAJ" },
        },
      ]}
    />
  );
}
