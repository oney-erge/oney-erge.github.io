import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "speculative-decoding-pard-tree";

export const metadata = articleMetadata(SLUG, ["speculative decoding", "PARD", "parallel draft model", "token tree", "Qwen3", "Llama 3", "LLM inference"]);

export default function SpeculativePart3() {
  return <ArticlePage slug={SLUG} about={["speculative decoding", "PARD", "large language model inference"]} />;
}
