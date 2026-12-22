import { getProjectPage } from "@/data/pages";
import { renderCard } from "../../../writing/_shared/share-card";

export const dynamic = "force-static";

export function GET() {
  const { name, cover } = getProjectPage("localdeploy");
  return renderCard({ kicker: "Project", title: name, cover });
}
