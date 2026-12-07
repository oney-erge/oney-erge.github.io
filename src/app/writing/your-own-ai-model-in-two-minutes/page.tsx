import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "your-own-ai-model-in-two-minutes";

export const metadata = articleMetadata(SLUG, ["local AI", "run an AI model locally", "private AI", "offline AI", "LocalDeploy", "llama.cpp", "Qwen3.5"]);

export default function YourOwnAiModelInTwoMinutes() {
  return <ArticlePage slug={SLUG} about={["local AI models", "LocalDeploy"]} />;
}
