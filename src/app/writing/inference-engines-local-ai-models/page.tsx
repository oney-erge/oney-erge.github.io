import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "inference-engines-local-ai-models";

export const metadata = articleMetadata(SLUG, ["inference engine", "llama.cpp", "Ollama", "vLLM", "Strata", "MTP", "prompt cache", "decision models", "LocalDeploy"]);

export default function InferenceEnginesLocalAiModels() {
  return <ArticlePage slug={SLUG} about={["LLM inference engines", "llama.cpp"]} />;
}
