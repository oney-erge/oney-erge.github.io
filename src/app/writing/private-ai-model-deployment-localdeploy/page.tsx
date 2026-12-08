import { ArticlePage, articleMetadata } from "../_shared/article-page";

const SLUG = "private-ai-model-deployment-localdeploy";

export const metadata = articleMetadata(SLUG, ["local AI", "private AI", "run an AI model locally", "open-source models", "LocalDeploy", "llama.cpp", "Ollama"]);

export default function PrivateAiModelDeploymentLocalDeploy() {
  return <ArticlePage slug={SLUG} about={["local AI models", "LocalDeploy"]} />;
}
