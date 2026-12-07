import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "177b-moe-model-locally";

export const metadata = articleMetadata(SLUG, ["mixture of experts", "Qwen3.8-Flash-Next", "Strata", "local coding assistant", "RTX 5090", "LocalDeploy"]);

export default function LargeMoeModelLocally() {
  return <ArticlePage slug={SLUG} about={["mixture-of-experts models", "local LLM inference"]} />;
}
