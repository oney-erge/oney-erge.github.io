import { getPaperPage } from "@/data/pages";
import { renderCard } from "../../../writing/_shared/share-card";

export const dynamic = "force-static";

export function GET() {
  const { title, cover } = getPaperPage("tree-speculative-decoding");
  return renderCard({ kicker: "Paper", title, cover });
}
