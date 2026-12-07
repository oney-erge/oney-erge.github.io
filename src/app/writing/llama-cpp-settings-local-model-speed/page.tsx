import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "llama-cpp-settings-local-model-speed";

export const metadata = articleMetadata(SLUG, ["llama.cpp", "MTP", "speculative decoding", "prompt cache", "local LLM speed", "RTX 5090", "LocalDeploy"]);

export default function LlamaCppSettingsLocalModelSpeed() {
  return <ArticlePage slug={SLUG} about={["LLM inference speed", "llama.cpp"]} />;
}
