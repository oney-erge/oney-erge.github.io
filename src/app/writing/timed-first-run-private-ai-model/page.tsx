import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "timed-first-run-private-ai-model";

export const metadata = articleMetadata(SLUG, ["local AI", "run an AI model locally", "private AI", "offline AI", "LocalDeploy", "llama.cpp", "Qwen3.5"]);

export default function TimedFirstRunPrivateAiModel() {
  return <ArticlePage slug={SLUG} about={["local AI models", "LocalDeploy"]} />;
}
