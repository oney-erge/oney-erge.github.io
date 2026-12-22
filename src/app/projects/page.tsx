import { OverviewPageView, overviewMetadata } from "../_pages/overview-page";
import { projectPages, projectsOverview } from "@/data/pages";
import { projects } from "@/data/projects";

export const metadata = overviewMetadata(projectsOverview);

export default function ProjectsPage() {
  return (
    <OverviewPageView
      page={projectsOverview}
      groups={[{
        entries: projects.map((project) => {
          const page = projectPages.find((item) => item.slug === project.page);
          const github = { label: "GitHub", href: `https://github.com/oney-erge/${project.repo}` };
          return {
            kind: project.field,
            title: project.name,
            text: page ? page.deck : `${project.outcome} ${project.detail}`,
            links: [
              ...(page ? [{ label: "About and how to start", href: page.href }] : []),
              github,
              ...(project.demo ? [{ label: project.demoLabel ?? "Try the recorded demo", href: project.demo }] : []),
              ...(project.replay ? [{ label: project.replayLabel ?? "Watch recorded replay", href: project.replay }] : []),
            ],
          };
        }),
        more: { label: "More on GitHub", href: "https://github.com/oney-erge" },
      }]}
    />
  );
}
