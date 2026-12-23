export type ProjectVisual =
  | "ybm"
  | "afterimage"
  | "localdeploy"
  | "agentgymnasium"
  | "creature"
  | "segcraft";

export type Project = {
  /**
   * Anchor for the homepage card (`/#project-<slug>`) and the path of the
   * retired `/work/<slug>/` page, which now redirects to that card. Changing a
   * slug breaks links that already point at either address.
   */
  slug: string;
  name: string;
  /** Repository name under github.com/oney-erge. The card links straight to it. */
  repo: string;
  field: string;
  outcome: string;
  detail: string;
  tags: string[];
  visual: ProjectVisual;
  replay?: string;
  /** Text of the replay link; defaults to "Watch recorded replay". */
  replayLabel?: string;
  /** A page of this site that runs the project in the browser, and the text of its link. */
  demo?: string;
  demoLabel?: string;
  /** Slug of its page under /projects/ (src/data/pages.ts), if it has one. */
  page?: string;
};

export const projects: Project[] = [
  {
    slug: "ybm-local-ai-agent",
    page: "ybm",
    name: "YBM",
    repo: "YBM",
    field: "Agent systems",
    outcome: "An assistant for your own computer that runs on a local model.",
    detail:
      "Message it from the web, Telegram, or WhatsApp. It works on your files, web pages, and programs, and records what it did.",
    tags: ["Local 9B model", "Approvals and receipts", "Measured results"],
    visual: "ybm",
    replay: "/media/ybm-tour.mp4",
    replayLabel: "Watch the 80-second tour",
    demo: "/demo/ybm/",
    demoLabel: "Try the replays",
  },
  {
    slug: "afterimage-full-precision-llm-inference",
    page: "afterimage",
    name: "Afterimage",
    repo: "Afterimage",
    field: "Inference systems",
    outcome: "Run large, full-precision models on smaller GPUs.",
    detail:
      "It ran a 29.5 GB model on an 8 GB GPU by streaming losslessly compressed weights one layer at a time.",
    tags: ["Lossless compression", "CUDA memory streaming", "Inference research"],
    visual: "afterimage",
  },
  {
    slug: "localdeploy-local-ai-models",
    page: "localdeploy",
    name: "LocalDeploy",
    repo: "LocalDeploy",
    field: "Local AI",
    outcome: "Browse local AI models, see which fit your PC, and run them in one click.",
    detail:
      "It shows which version of a model fits your GPU and RAM, deploys and serves it on llama.cpp, Ollama, vLLM or Strata, and connects your apps to it: coding assistants, chat, agents and more.",
    tags: ["Hardware-aware picks", "One-click Get & run", "OpenAI, Anthropic, Ollama APIs"],
    visual: "localdeploy",
    replay: "/media/localdeploy-tour.mp4",
    replayLabel: "Watch the video (81 s)",
  },
  {
    slug: "agentgymnasium-ai-agent-physics-sandbox",
    name: "AgentGymnasium",
    repo: "AgentGymnasium",
    field: "Agent evaluation",
    outcome: "Give an AI agent something to build, and let physics test it.",
    detail:
      "The agent designs a bridge, a sorter or a creature. A physics engine runs the design, scores it, and tells the agent what failed.",
    tags: ["Agent evaluation", "Physics challenges", "MCP server"],
    visual: "agentgymnasium",
    demo: "/AgentGymnasium/",
    demoLabel: "Pick the bridge that holds",
  },
  {
    slug: "creature-lab-robot-morphology",
    page: "creature-lab",
    name: "Creature Lab",
    repo: "Creature-Lab",
    field: "Robotics",
    outcome: "Stress-test a real robot, see why it fell, and prove the fix.",
    detail:
      "Runs published robots with their own trained policies, explains each fall, and tests the fix.",
    tags: ["Real robots", "Fall diagnosis", "What-if runs"],
    visual: "creature",
    replay: "/media/creature-lab-tour.mp4",
    replayLabel: "Watch the 1-minute tour",
    demo: "/Creature-Lab/",
    demoLabel: "Try the recorded demo",
  },
  {
    slug: "segcraft-semantic-segmentation",
    name: "SegCraft",
    repo: "SegCraft-Semantic-Segmentation",
    field: "Computer vision",
    outcome: "Train a segmentation model on your own images and keep it.",
    detail:
      "It checks your labels, trains and compares models, and runs the best one on images or videos.",
    tags: ["Semantic segmentation", "Training on your images", "Video inference"],
    visual: "segcraft",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
