import type { WritingPost } from "@/data/writing";

/*
 * The pages of single papers and projects. The text of each page is in the article.html of its
 * folder under src/app/papers and src/app/projects; what is listed here is what also goes into the
 * search labels, the share card, the sitemap and the homepage.
 */

type InfoPage = {
  slug: string;
  href: string;
  /** Title for search results and link previews. */
  searchTitle: string;
  description: string;
  /** Last change of the page itself, as a full ISO 8601 datetime. */
  dateModified: string;
  cover: WritingPost["cover"];
  /** Links shown as buttons under the title; the first one is the main one. */
  actions: Array<{ label: string; href: string }>;
  /** Slugs of the posts about it, most useful first. */
  posts: string[];
  keywords: string[];
};

export type PaperPage = InfoPage & {
  title: string;
  deck: string;
  /** Date and time of the Zenodo record, and the same day as shown to readers. */
  datePublished: string;
  dateLabel: string;
  /** Google Scholar reads the day as YYYY/MM/DD. */
  scholarDate: string;
  pages: number;
  doi: string;
  pdf: string;
  /** The abstract as published, unchanged. */
  abstract: string;
  bibtexKey: string;
};

export type ProjectPage = InfoPage & {
  name: string;
  deck: string;
  field: string;
  facts: string[];
  /** Properties of the project for search engines (schema.org). */
  schema: Record<string, unknown>;
  video?: NonNullable<WritingPost["video"]>;
  papers?: string[];
};

export const PAGES_MODIFIED = "2026-12-22T13:31:00-06:00";
const CC_BY = "https://creativecommons.org/licenses/by/4.0/";
export const PAPER_LICENSE = { label: "CC BY 4.0", href: CC_BY };

/** The pages that list the papers and the projects. */
export const papersOverview = {
  href: "/papers/",
  name: "Papers",
  searchTitle: "Papers on LLM Inference and Hybrid Modeling",
  description:
    "Papers by Oney Erge on large language model (LLM) inference, limited GPU memory and hybrid modeling, with PDFs and code for the latest ones.",
  intro: "My latest papers are on running large language models with less GPU memory and less time. The earlier ones combine physics with data-driven models.",
};

export const projectsOverview = {
  href: "/projects/",
  name: "Projects",
  searchTitle: "Open-Source AI and Robotics Projects",
  description:
    "Open-source projects by Oney Erge: run AI models on your own computer, test robots and agents in simulation, and train segmentation models.",
  intro: "These are some of the projects I work on in public. All of them are free and open source. I hope they are useful to you in one way or another.",
};

export const paperPages: PaperPage[] = [
  {
    slug: "tree-speculative-decoding",
    href: "/papers/tree-speculative-decoding/",
    title: "Tree-Based Speculative Decoding With a Reusable Parallel Draft Model",
    searchTitle: "Tree-Based Speculative Decoding With a Reusable Parallel Draft Model",
    deck: "With a tree of guesses from one public draft model, language models generated text 24 to 32% faster than with the usual chain of guesses. No training was needed.",
    description:
      "A tree of guesses from one public draft model (PARD) made five language models 24 to 32% faster than a chain. Abstract, PDF, code and citation.",
    datePublished: "2026-12-22T03:18:07+00:00",
    dateModified: PAGES_MODIFIED,
    dateLabel: "December 22, 2026",
    scholarDate: "2026/12/22",
    pages: 22,
    doi: "10.5281/zenodo.25511609",
    pdf: "/papers/tree-speculative-decoding/erge-2026-tree-based-speculative-decoding.pdf",
    abstract:
      "A tree-based speculative decoding method is proposed in this study that uses a publicly available draft model to reduce the time required by large language models (LLMs). An LLM generates text one token (a word or part of a word) at a time, and the complete model has to be run once for each of them. In speculative decoding, a smaller model (the draft model) predicts the next several tokens and the LLM checks them together, which is faster. There are two major shortcomings, however, to the usual approach. First, many draft models are trained for one specific LLM, and this costly training has to be repeated for every new model or size. Second, often only the most likely sequence is checked, and everything after its first incorrect token is discarded. The proposed method combines two existing parts, i.e., a publicly available and reusable draft model (PARD), which can be shared by LLMs of different sizes, and a tree of its most likely alternatives. To the best of the author's knowledge, PARD has previously been used only with a single sequence, whereas in this study it is used with a tree. The baseline is the same draft model with fixed speculation, i.e., a single sequence with a fixed number of tokens is checked each time. The results on 400 test prompts show that, compared with this baseline, the proposed method increased the generation rate by 24.2% for Qwen3 8B and 28.7% for Llama 3.1 8B. For the smaller models (Qwen3 4B, Qwen3 1.7B and Llama 3.2 3B), the increase was between 28.7 and 31.5%. A similar increase (23.4 and 24.7%) was obtained for the two 8B models with random sampling, in which the next token is drawn at random instead of always being the most likely one. Additionally, the generation rate was only 1.7% lower than with a draft model trained specifically for Qwen3 8B, and 7.2% higher than with one trained for Llama 3.1 8B, which indicates that a publicly available draft model can be a practical alternative to training a new one for each LLM. Being able to generate text faster makes it more practical to run LLMs on personal computers and allows the available computing hardware to be used more efficiently.",
    bibtexKey: "erge2026tree",
    cover: { label: "Speculative decoding", metric: "+24 to 32%", caption: "tree of guesses against a chain", note: "Five models, one public draft model" },
    actions: [
      { label: "PDF, 22 pages", href: "/papers/tree-speculative-decoding/erge-2026-tree-based-speculative-decoding.pdf" },
      { label: "Zenodo", href: "https://doi.org/10.5281/zenodo.25511609" },
      { label: "Code", href: "https://github.com/oney-erge/Afterimage/tree/main/afterimage/speclab" },
    ],
    posts: ["speculative-decoding-pard-tree", "speculative-decoding-streamed-inference"],
    keywords: ["speculative decoding", "token tree", "PARD", "parallel draft model", "large language models", "LLM inference"],
  },
  {
    slug: "weight-placement",
    href: "/papers/weight-placement/",
    title: "Schedule-Aware Exact Weight Placement for Large Language Models with Limited GPU Memory",
    searchTitle: "Schedule-Aware Exact Weight Placement for Large Language Models with Limited GPU Memory",
    deck: "H6.5 chooses which weights of a large model stay on the GPU, so that the GPU waits less. The weights themselves remain unchanged.",
    description:
      "H6.5 chooses which weights of a large language model stay on the GPU, for less memory and less waiting. Abstract, PDF, code, data and citation.",
    datePublished: "2026-10-14T02:21:18+00:00",
    dateModified: PAGES_MODIFIED,
    dateLabel: "October 14, 2026",
    scholarDate: "2026/10/14",
    pages: 18,
    doi: "10.5281/zenodo.23322525",
    pdf: "/papers/weight-placement/erge-2026-schedule-aware-exact-weight-placement.pdf",
    abstract:
      "When a language model is larger than the GPU memory available to run it, only part of its weights can remain on the GPU; the rest must be fetched from system memory or storage as the model runs. This study presents H6.5, a schedule-aware exact-weight placement method that optimizes tensor placement by selecting where each model tensor should reside under fixed GPU- and host-memory budgets. Across 20 controlled comparisons in two confirmation studies, each comparing H6.5 with the traffic control on matched Llama-3.3-70B requests, H6.5 reduced peak incremental GPU memory by about 23% and reduced one-token request latency by about 13% overall on an RTX 5090. The optimized H6.5 placement kept the 2.1 GB output head resident on the GPU, avoiding an equivalent transient allocation. Against a greedy placement rule, H6.5 used about 20% less peak incremental GPU memory and reduced latency by about 16%. Three repeat studies on new prompts supported the same latency and memory benefits. Additionally, to test whether the result extends beyond the primary Llama configuration, Qwen3-14B and Gemma 2 27B were evaluated on an RTX 3080 Laptop GPU. H6.5 reduced peak incremental GPU memory by about 12–13% on both models and lowered observed one-token latency by about 4% and 11%, respectively, relative to the same-engine traffic control. Overall, these results show that the H6.5 placement optimization can reduce runtime GPU-memory requirements and speed up inference on memory-constrained GPUs while preserving the model's released weight values.",
    bibtexKey: "erge2026placement",
    cover: { label: "Weight placement", metric: "−23%", caption: "peak extra GPU memory for Llama-3.3-70B", note: "And 13% less request time, on an RTX 5090" },
    actions: [
      { label: "PDF, 18 pages", href: "/papers/weight-placement/erge-2026-schedule-aware-exact-weight-placement.pdf" },
      { label: "Zenodo", href: "https://doi.org/10.5281/zenodo.23322525" },
      { label: "Code and data", href: "https://github.com/oney-erge/Afterimage/tree/main/evidence/h65-paper1" },
    ],
    posts: ["schedule-aware-exact-weight-placement", "moving-weights-storage-to-gpu"],
    keywords: ["large language models", "GPU memory", "model offloading", "tensor placement", "exact-weight inference"],
  },
];

export const projectPages: ProjectPage[] = [
  {
    slug: "localdeploy",
    href: "/projects/localdeploy/",
    name: "LocalDeploy",
    searchTitle: "LocalDeploy: Local AI Models That Fit Your PC",
    deck: "LocalDeploy finds the AI models that fit your computer, runs them and connects them to your tools.",
    description:
      "LocalDeploy checks your GPU, RAM and disk, shows which local AI models fit, runs them and connects them to your tools. Free and open source.",
    field: "Local AI",
    facts: ["Free and open source (MIT)", "Windows, macOS and Linux"],
    dateModified: PAGES_MODIFIED,
    cover: { label: "Local AI", metric: "Fits your PC", caption: "finds, runs and connects AI models", note: "Free and open source" },
    actions: [
      { label: "GitHub", href: "https://github.com/oney-erge/LocalDeploy" },
      { label: "PyPI", href: "https://pypi.org/project/localdeploy/" },
      { label: "First-run guide", href: "/writing/private-ai-model-deployment-localdeploy/" },
    ],
    posts: [
      "private-ai-model-deployment-localdeploy",
      "inference-engines-local-ai-models",
      "177b-moe-model-locally",
      "decision-model-message-routing",
    ],
    keywords: ["LocalDeploy", "run AI models locally", "local LLM", "private AI", "llama.cpp", "Ollama", "vLLM"],
    schema: {
      // Not SoftwareApplication: Google reports that type as invalid without ratings.
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/oney-erge/LocalDeploy",
      programmingLanguage: "Python",
      runtimePlatform: "Python 3.11 or newer",
      license: "https://github.com/oney-erge/LocalDeploy/blob/main/LICENSE",
      sameAs: ["https://github.com/oney-erge/LocalDeploy", "https://pypi.org/project/localdeploy/"],
    },
    video: {
      name: "LocalDeploy: run the AI models that fit your PC",
      description:
        "An 81-second tour of LocalDeploy: search for a model, see which versions fit the computer, download and start one, chat with it and compare two models.",
      src: "/media/localdeploy-tour.mp4",
      poster: "/media/localdeploy-tour-poster.webp",
      duration: "PT1M21S",
      uploadDate: "2026-12-05T01:54:47-06:00",
    },
  },
  {
    slug: "afterimage",
    href: "/projects/afterimage/",
    name: "Afterimage",
    searchTitle: "Afterimage: Run LLMs Larger Than Your GPU Memory",
    deck: "Afterimage runs language models that are larger than your GPU memory, without quantizing their weights.",
    description:
      "Afterimage runs large language models (LLMs) that do not fit in your GPU memory, without quantizing them. Measured speed, how to start and limits.",
    field: "Inference systems",
    facts: ["Free and open source (Apache 2.0)", "Linux, Windows and macOS (CPU only)"],
    dateModified: PAGES_MODIFIED,
    cover: { label: "Streamed inference", metric: "29.5 GB", caption: "model on an 8 GB laptop GPU", note: "Weights stored without loss" },
    actions: [
      { label: "GitHub", href: "https://github.com/oney-erge/Afterimage" },
      { label: "All results", href: "https://github.com/oney-erge/Afterimage#results" },
    ],
    posts: ["llm-memory-requirements-consumer-gpu", "moving-weights-storage-to-gpu"],
    papers: ["weight-placement", "tree-speculative-decoding"],
    keywords: ["Afterimage", "LLM larger than VRAM", "weight streaming", "lossless compression", "model offloading", "full-precision LLM inference"],
    schema: {
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/oney-erge/Afterimage",
      programmingLanguage: "Python",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      sameAs: ["https://github.com/oney-erge/Afterimage"],
    },
  },
  {
    slug: "ybm",
    href: "/projects/ybm/",
    name: "YBM",
    searchTitle: "YBM: A Local AI Assistant for Your Own Computer",
    deck: "YBM is an assistant for your own computer. It runs on a local AI model, asks before it changes your files and records what it did.",
    description:
      "YBM is an open-source AI assistant that works on your own files, web pages and programs with a local model. It asks first and keeps a receipt.",
    field: "Agent systems",
    facts: ["Free and open source (MIT)", "Windows, macOS and Linux"],
    dateModified: "2026-12-22T18:27:00-06:00",
    cover: { label: "Agent systems", metric: "Asks first", caption: "an assistant for your own computer", note: "Runs on a local 9B model" },
    actions: [
      { label: "GitHub", href: "https://github.com/oney-erge/YBM" },
      { label: "Try the replays", href: "/demo/ybm/" },
      { label: "Measured results", href: "https://github.com/oney-erge/YBM/blob/main/docs/MEASURED.md" },
    ],
    posts: ["decision-model-message-routing"],
    keywords: ["YBM", "local AI assistant", "local AI agent", "computer automation", "Qwen3.5 9B", "private AI"],
    schema: {
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/oney-erge/YBM",
      programmingLanguage: ["Python", "TypeScript"],
      license: "https://github.com/oney-erge/YBM/blob/main/LICENSE",
      sameAs: ["https://github.com/oney-erge/YBM"],
    },
    video: {
      name: "YBM: message your own computer and have it do the work",
      description:
        "An 80-second tour of YBM: from a phone, it counts the games on the computer, organizes a folder of 24 files after an approval and writes a small web page.",
      src: "/media/ybm-tour.mp4",
      poster: "/media/ybm-tour-poster.webp",
      duration: "PT1M20S",
      uploadDate: "2026-11-20T10:51:43-06:00",
    },
  },
  {
    slug: "creature-lab",
    href: "/projects/creature-lab/",
    name: "Creature Lab",
    searchTitle: "Creature Lab: Test Why a Walking Robot Falls",
    deck: "Creature Lab shows which shoves, slopes and weak motors make a simulated robot fall, and why. Then you can keep each fall as a test.",
    description:
      "Creature Lab tests the AI controller of a walking robot in MuJoCo on a laptop CPU, explains why it falls and keeps each fall as a regression test.",
    field: "Robotics",
    facts: ["Free and open source (Apache 2.0)", "Windows, macOS and Linux"],
    dateModified: "2026-12-22T18:27:00-06:00",
    cover: { label: "Robotics", metric: "Why it fell", caption: "tests for walking robots in simulation", note: "Runs on a laptop CPU" },
    actions: [
      { label: "Try the recorded demo", href: "/Creature-Lab/" },
      { label: "GitHub", href: "https://github.com/oney-erge/Creature-Lab" },
      { label: "PyPI", href: "https://pypi.org/project/creature-lab/" },
    ],
    posts: [],
    keywords: ["Creature Lab", "legged robot testing", "MuJoCo", "robot policy evaluation", "regression test", "Unitree G1", "Isaac Lab"],
    schema: {
      "@type": "SoftwareSourceCode",
      codeRepository: "https://github.com/oney-erge/Creature-Lab",
      programmingLanguage: "Python",
      runtimePlatform: "Python 3.11 to 3.14",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      sameAs: ["https://github.com/oney-erge/Creature-Lab", "https://pypi.org/project/creature-lab/"],
    },
    video: {
      name: "Creature Lab: turn a robot's fall into a regression test",
      description:
        "A 95-second tour of Creature Lab: the same shove on two versions of a humanoid's controller, why one falls, and how the fall is kept as a test.",
      src: "/media/creature-lab-video.mp4",
      poster: "/media/creature-lab-video-poster.webp",
      duration: "PT1M35S",
      uploadDate: "2026-12-22T18:27:00-06:00",
    },
  },
];

export function getPaperPage(slug: string): PaperPage {
  const page = paperPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`Unknown paper page: ${slug}`);
  return page;
}

export function getProjectPage(slug: string): ProjectPage {
  const page = projectPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`Unknown project page: ${slug}`);
  return page;
}

/** Path of the generated social preview card. */
export function pageImagePath(page: { href: string }) {
  return `${page.href}share.png`;
}
