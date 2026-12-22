export type WritingSeries = {
  id: string;
  title: string;
  /** Short label shown above the collection title. */
  collectionLabel: string;
  /** Name used with the part number in navigation. */
  itemLabel: string;
  description: string;
};

export type WritingPost = {
  slug: string;
  href: string;
  title: string;
  /** Page title for search results and link previews, when the visible title uses a label people do not search for. */
  searchTitle?: string;
  /** One line used in series lists. */
  hook: string;
  description: string;
  seriesId: string;
  part: number;
  /** "upcoming" parts are listed in their series but not linked, indexed, or added to the feed. */
  status: "published" | "upcoming";
  datePublished: string;
  dateModified: string;
  dateLabel: string;
  readingTime: string;
  tags: string[];
  /** Figure shown on the post's share card (share.png in its folder). */
  cover: {
    label: string;
    metric: string;
    caption: string;
    note: string;
  };
  /** The narrated video embedded in article.html, described to search engines as a VideoObject. */
  video?: {
    name: string;
    description: string;
    src: string;
    poster: string;
    /** ISO 8601 duration, e.g. "PT3M". */
    duration: string;
    uploadDate: string;
  };
};

export const WRITING_DESCRIPTION =
  "Articles by Oney Erge on running AI models on personal computers: private deployment with LocalDeploy, inference engines and decision models, a 177B mixture-of-experts model on one GPU, GPU memory budgets, streamed inference, weight placement and speculative decoding.";

export const writingSeries: WritingSeries[] = [
  {
    id: "local-ai",
    title: "Running AI Models on a Personal Computer",
    collectionLabel: "Local AI",
    itemLabel: "Article",
    description:
      "Three articles on local AI with LocalDeploy: deploying a private model, inference engines and decision models, and a 177B mixture-of-experts model on one GPU.",
  },
  {
    id: "small-gpus",
    title: "Large Language Models on Limited GPUs",
    collectionLabel: "LLM inference",
    itemLabel: "Article",
    description:
      "Four articles on fitting a model, reserving context memory, moving weights, and choosing their placement.",
  },
  {
    id: "speculative-decoding",
    title: "Speculative Decoding for LLM Inference",
    collectionLabel: "Speculative decoding",
    itemLabel: "Article",
    description:
      "Three articles on using draft models to reduce expensive target-model passes.",
  },
  {
    id: "decision-models",
    title: "Local Decision Models",
    collectionLabel: "Decision models",
    itemLabel: "Article",
    description:
      "Small local models that classify and route requests in place of an LLM, compared on a laptop CPU and GPU.",
  },
];

/** Every post, published or upcoming, in series order. */
const allPosts: WritingPost[] = [
  {
    slug: "llm-memory-requirements-consumer-gpu",
    href: "/writing/llm-memory-requirements-consumer-gpu/",
    title: "How to Run a 14B Model on an 8 GB GPU",
    hook: "Qwen3-14B has 29.5 GB of released BF16 weights. This article explains the memory budget and how streamed execution makes the model run on an 8 GB GPU.",
    description:
      "A memory budget and streamed execution for running Qwen3-14B's released BF16 weights when they exceed GPU memory.",
    seriesId: "small-gpus",
    part: 1,
    status: "published",
    datePublished: "2026-09-13T12:00:00-05:00",
    dateModified: "2026-10-22T12:04:43-05:00",
    dateLabel: "September 13, 2026",
    readingTime: "6 min read",
    tags: ["GPU memory", "LLM inference", "BF16"],
    cover: {
      label: "Model memory map",
      metric: "29.5 GB",
      caption: "Qwen3-14B · BF16 weights",
      note: "Measured against an 8 GB laptop GPU",
    },
  },
  {
    slug: "kv-cache-streamed-inference-consumer-gpu",
    href: "/writing/kv-cache-streamed-inference-consumer-gpu/",
    title: "How Context Length Affects GPU Memory",
    hook: "The KV cache grows with context length. This article calculates its cost for Qwen3-14B and shows why model weights are only part of the GPU-memory budget.",
    description:
      "How the KV cache grows with context length and changes the available memory for a streamed Qwen3-14B run.",
    seriesId: "small-gpus",
    part: 2,
    status: "published",
    datePublished: "2026-10-14T18:00:00-05:00",
    dateModified: "2026-10-22T12:04:43-05:00",
    dateLabel: "October 14, 2026",
    readingTime: "5 min read",
    tags: ["KV cache", "LLM inference", "Streaming"],
    cover: {
      label: "KV cache",
      metric: "5.4 GB",
      caption: "Qwen3-14B · 32K tokens",
      note: "On top of the weights",
    },
  },
  {
    slug: "moving-weights-storage-to-gpu",
    href: "/writing/moving-weights-storage-to-gpu/",
    title: "Why Weight Offloading Slows Inference",
    hook: "Each streamed tensor is read, decompressed, and copied to the GPU. The timing shows which steps delay generation.",
    description:
      "Storage reads, decompression, and transfers in streamed LLM inference, with measured bottlenecks.",
    seriesId: "small-gpus",
    part: 3,
    status: "published",
    datePublished: "2026-10-14T18:00:00-05:00",
    dateModified: "2026-10-22T12:04:43-05:00",
    dateLabel: "October 14, 2026",
    readingTime: "5 min read",
    tags: ["Memory hierarchy", "Lossless compression", "Prefetching"],
    cover: {
      label: "Weight transfer",
      metric: "2.3 GB/s",
      caption: "Cold SSD read · laptop",
      note: "The slowest step of the trip",
    },
  },
  {
    slug: "schedule-aware-exact-weight-placement",
    href: "/writing/schedule-aware-exact-weight-placement/",
    title: "How H6.5 Optimizes Weight Placement",
    searchTitle: "Exact Weight Placement for LLMs with Limited GPU Memory (H6.5)",
    hook: "H6.5 chooses where to keep model weights so the GPU spends less time waiting for them.",
    description:
      "How H6.5 decides which LLM weights stay on the GPU, in RAM, or on the SSD, so Llama-3.3-70B on a 32 GB GPU waits less: 23% lower peak GPU memory and about 13% faster requests.",
    seriesId: "small-gpus",
    part: 4,
    status: "published",
    datePublished: "2026-10-14T18:00:00-05:00",
    dateModified: "2026-10-27T20:07:02-05:00",
    dateLabel: "October 14, 2026",
    readingTime: "5 min read",
    tags: ["Weight placement", "H6.5"],
    cover: {
      label: "H6.5 result",
      metric: "−23%",
      caption: "Peak GPU memory · Llama-3.3-70B",
      note: "Lower in all 20 matched requests",
    },
    video: {
      name: "H6.5 explained in 3 minutes: exact weight placement on limited GPU memory",
      description:
        "Why a 141 GB model has to stream its weights to a 32 GB GPU, why that trip makes the GPU wait, and how H6.5 chooses which weights to keep close.",
      src: "/media/h65-explainer-3min.mp4",
      poster: "/media/h65-explainer-poster.jpg",
      duration: "PT3M",
      uploadDate: "2026-10-14T18:00:00-05:00",
    },
  },
  {
    slug: "speculative-decoding-streamed-inference",
    href: "/writing/speculative-decoding-streamed-inference/",
    title: "How Speculative Decoding Speeds Up Inference",
    hook: "A small draft model guesses the next tokens and the large model checks them in one pass, with the same output. On my laptop with an 8 GB GPU, it made streamed Qwen3-14B almost twice as fast.",
    description:
      "How speculative decoding reduces target-model passes, measured with Qwen3-14B on an 8 GB laptop GPU.",
    seriesId: "speculative-decoding",
    part: 1,
    status: "published",
    datePublished: "2026-10-14T19:00:00-05:00",
    dateModified: "2026-12-08T16:00:00-06:00",
    dateLabel: "October 14, 2026",
    readingTime: "6 min read",
    tags: ["Speculative decoding", "LLM inference", "Streaming"],
    cover: {
      label: "Fixed speculation",
      metric: "9.2 s",
      caption: "Per token · Qwen3-14B · 3.8 GB",
      note: "17 s per token without speculation",
    },
  },
  {
    slug: "speculative-decoding-variants",
    href: "/writing/speculative-decoding-variants/",
    title: "Speculative Decoding: Draft Models, Draft Length and Trees",
    hook: "Speculative decoding has many variants, which differ in where the draft comes from, how many tokens it proposes and whether it is checked as a chain or a tree. I compare the main ones with my laptop tests.",
    description:
      "How draft source, draft length, and tree verification affect speculative decoding for streamed models.",
    seriesId: "speculative-decoding",
    part: 2,
    status: "published",
    datePublished: "2026-10-14T19:00:00-05:00",
    dateModified: "2026-12-08T16:00:00-06:00",
    dateLabel: "October 14, 2026",
    readingTime: "4 min read",
    tags: ["Speculative decoding", "Self-speculation", "Token trees"],
    cover: {
      label: "Variants",
      metric: "3 choices",
      caption: "In every speculative decoder",
      note: "Draft source, length, and shape",
    },
  },
  {
    slug: "speculative-decoding-pard-tree",
    href: "/writing/speculative-decoding-pard-tree/",
    title: "Speculative Decoding with PARD and a Tree",
    searchTitle: "PARD with a Draft Tree: Faster LLMs, No Training",
    hook: "PARD is a small public draft model from AMD. With a tree of its guesses, Qwen3 8B ran about 3.8 times as fast as without a draft, with no training.",
    description:
      "A tree of PARD's guesses is 24 to 32% faster than a chain on five Qwen3 and Llama 3 models, and about 3.8 times as fast as no draft on an RTX 5090.",
    seriesId: "speculative-decoding",
    part: 3,
    status: "published",
    datePublished: "2026-12-22T08:00:00-06:00",
    dateModified: "2026-12-22T08:00:00-06:00",
    dateLabel: "December 22, 2026",
    readingTime: "3 min read",
    tags: ["Speculative decoding", "PARD", "Token trees"],
    cover: {
      label: "PARD with a tree",
      metric: "3.8×",
      caption: "Qwen3 8B · against no draft",
      note: "101 to 388 tokens/s on an RTX 5090",
    },
  },
  {
    slug: "decision-model-message-routing",
    href: "/writing/decision-model-message-routing/",
    title: "Routing Agent Messages with a Local Decision Model",
    searchTitle: "Local Decision Models for Routing Agent Messages: CPU and GPU Comparison",
    hook: "An 8B LLM took about 15 seconds to classify each message for my agent. I compared 11 local decision models; d3-lite does it in half a second on the CPU.",
    description:
      "11 open decision models compared with an 8B LLM for classifying an agent's messages: accuracy and time on a laptop CPU and GPU, with the data.",
    seriesId: "decision-models",
    part: 1,
    status: "published",
    datePublished: "2026-10-29T18:00:00-05:00",
    dateModified: "2026-12-08T16:00:00-06:00",
    dateLabel: "October 29, 2026",
    readingTime: "3 min read",
    tags: ["Decision models", "LLM agents", "llama.cpp"],
    cover: {
      label: "Message routing",
      metric: "0.5 s",
      caption: "d3-lite · 8 CPU threads",
      note: "The 8B LLM takes about 15 s",
    },
  },
  {
    slug: "private-ai-model-deployment-localdeploy",
    href: "/writing/private-ai-model-deployment-localdeploy/",
    title: "Private AI Model Deployment with LocalDeploy",
    searchTitle: "How to Run Open-Source AI Models Privately on Your Own Computer with LocalDeploy",
    hook: "Open-source AI models can run on your own computer, privately and for free. LocalDeploy finds the models that fit your hardware, deploys and optimizes them, and lets you start using a local AI model in a few minutes.",
    description:
      "Why run AI models locally, what makes it hard (models, quantized versions, memory, engines, settings) and how LocalDeploy handles it: browse, download and run a model with one click, then chat, benchmark or call it through one API address.",
    seriesId: "local-ai",
    part: 1,
    status: "published",
    datePublished: "2026-12-08T12:00:00-06:00",
    dateModified: "2026-12-08T12:00:00-06:00",
    dateLabel: "December 8, 2026",
    readingTime: "5 min read",
    tags: ["Local AI", "LocalDeploy", "Private AI"],
    cover: {
      label: "Private AI on your computer",
      metric: "One click",
      caption: "Browse, download and run a model",
      note: "llama.cpp · Ollama · vLLM · Strata",
    },
    video: {
      name: "Your first AI model on your own computer, in 5 steps",
      description:
        "A one-minute guide: install LocalDeploy, start it, and get a private AI model answering on your own computer in about two minutes.",
      src: "/media/localdeploy-first-model.mp4",
      poster: "/media/localdeploy-first-model-poster.jpg",
      duration: "PT59S",
      uploadDate: "2026-12-06T18:00:00-06:00",
    },
  },
  {
    slug: "inference-engines-local-ai-models",
    href: "/writing/inference-engines-local-ai-models/",
    title: "Inference Engines for Local AI Models",
    searchTitle: "llama.cpp, Ollama, vLLM and Strata: Inference Engines for Local AI Models, with Speed Checks",
    hook: "llama.cpp, Ollama, vLLM and Strata run the same open models for different jobs. How LocalDeploy uses each, how a decision model on the CPU compares with a language model, and settings that made a model about 2.4 times faster.",
    description:
      "What llama.cpp, Ollama, vLLM and Strata are for, how LocalDeploy runs them, where a decision model on the CPU lands against language models, and LocalDeploy's configuration layer: MTP drafting and a saved prompt cache, measured on an RTX 5090.",
    seriesId: "local-ai",
    part: 2,
    status: "published",
    datePublished: "2026-12-08T12:00:00-06:00",
    dateModified: "2026-12-08T15:00:00-06:00",
    dateLabel: "December 8, 2026",
    readingTime: "8 min read",
    tags: ["Inference engines", "llama.cpp", "LocalDeploy"],
    cover: {
      label: "Same GPU, same output",
      metric: "2.4×",
      caption: "78–81 to 184–192 tokens/s",
      note: "Qwen3.8 27B · MTP drafting",
    },
  },
  {
    slug: "177b-moe-model-locally",
    href: "/writing/177b-moe-model-locally/",
    title: "Running a 177B Mixture-of-Experts Model Locally",
    searchTitle: "Running a 177B Mixture-of-Experts Model Locally on One RTX 5090 with Strata and LocalDeploy",
    hook: "I tried Qwen 27B and 35B models as a local coding assistant and they were not enough, so I moved to a 177B mixture-of-experts model. It fits a 32 GB GPU with the experts in RAM and writes 165 to 207 tokens/s, about twice the published speed of GPT-5.",
    description:
      "Why a 177B mixture-of-experts model as a local coding assistant after Qwen 27B and 35B, how it fits a 32 GB GPU with the experts in RAM (Strata through LocalDeploy), how its 165 to 207 tokens per second compare with cloud models, and what it costs.",
    seriesId: "local-ai",
    part: 3,
    status: "published",
    datePublished: "2026-12-08T12:00:00-06:00",
    dateModified: "2026-12-08T12:00:00-06:00",
    dateLabel: "December 8, 2026",
    readingTime: "5 min read",
    tags: ["Mixture of experts", "Strata", "LocalDeploy"],
    cover: {
      label: "Qwen3.8-Flash-Next",
      metric: "165–207",
      caption: "Tokens/s on my RTX 5090",
      note: "177B model · ~6B active · 32 GB GPU",
    },
  },
];

/** Published posts, newest first. Used by the writing index, feed, and sitemap. */
export const writingPosts: WritingPost[] = allPosts
  .filter((post) => post.status === "published")
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || b.part - a.part);

export function getSeries(id: string): WritingSeries {
  const series = writingSeries.find((candidate) => candidate.id === id);
  if (!series) throw new Error(`Unknown writing series: ${id}`);
  return series;
}

/** Every part of a series, published or upcoming, in order. */
export function getSeriesParts(id: string): WritingPost[] {
  return allPosts.filter((post) => post.seriesId === id).sort((a, b) => a.part - b.part);
}

export function seriesLabel(post: WritingPost): string {
  return `${getSeries(post.seriesId).title} · Part ${post.part}`;
}

/** The post's social preview image, drawn at build time by its share.png route. */
export function shareImagePath(post: WritingPost): string {
  return `${post.href}share.png`;
}

export function getWritingPost(slug: string): WritingPost {
  const post = allPosts.find((candidate) => candidate.slug === slug);
  if (!post) throw new Error(`Unknown writing post: ${slug}`);
  return post;
}
