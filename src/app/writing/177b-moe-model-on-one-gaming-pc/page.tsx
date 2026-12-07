import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "177b-moe-model-on-one-gaming-pc";

export const metadata = articleMetadata(SLUG, ["mixture of experts", "Qwen3.8-Flash-Next", "Strata", "RTX 5090", "local LLM", "LocalDeploy"]);

export default function LargeMoeModelOnOneGamingPc() {
  return <ArticlePage slug={SLUG} about={["mixture-of-experts models", "local LLM inference"]} />;
}
