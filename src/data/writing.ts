export type WritingSeries = {
  id: string;
  title: string;
  /** Short label shown above the collection title. */
  collectionLabel: string;
  /** Name used with the part number in navigation. */
  itemLabel: string;
  description: string;
  /** Short narrated video, linked from the home page. */
  trailer?: {
    src: string;
    title: string;
  };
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
  "Articles by Oney Erge on running AI models on personal computers: a timed first run, the effect of llama.cpp settings on speed, very large models on one PC, GPU memory budgets, streamed inference, weight placement and speculative decoding.";

export const writingSeries: WritingSeries[] = [
  {
    id: "local-ai",
    title: "Running AI Models on a Personal Computer",
    collectionLabel: "Local AI",
    itemLabel: "Article",
    description:
      "Three measured articles on local AI with LocalDeploy: a timed first run, the effect of three llama.cpp settings on speed, and a 177B model on a single gaming PC.",
    trailer: {
      src: "/media/localdeploy-first-model.mp4",
      title: "Video guide · 1 min",
    },
  },
  {
    id: "small-gpus",
    title: "Large Language Models on Limited GPUs",
    collectionLabel: "LLM inference",
    itemLabel: "Article",
    description:
      "Four articles on fitting a model, reserving context memory, moving weights, and choosing their placement.",
    trailer: {
      src: "/media/h65-explainer-3min.mp4",
      title: "Video overview · 3 min",
    },
  },
  {
    id: "speculative-decoding",
    title: "Speculative Decoding for Streamed LLM Inference",
    collectionLabel: "Speculative decoding",
    itemLabel: "Article",
    description:
      "Two articles on using draft models to reduce expensive target-model passes.",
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
    hook: "A small draft model proposes tokens before the large model verifies them. Qwen3-14B fell from 17.4 to 9.2 seconds per token on an 8 GB GPU.",
    description:
      "How speculative decoding reduces target-model passes, measured with Qwen3-14B on an 8 GB laptop GPU.",
    seriesId: "speculative-decoding",
    part: 1,
    status: "published",
    datePublished: "2026-10-14T19:00:00-05:00",
    dateModified: "2026-10-22T12:04:43-05:00",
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
    title: "Speculative Decoding: Draft Models, Draft Length, and Trees",
    hook: "Draft source, proposed length, and verification shape determine speculative-decoding efficiency. This article compares the main choices and small laptop tests.",
    description:
      "How draft source, draft length, and tree verification affect speculative decoding for streamed models.",
    seriesId: "speculative-decoding",
    part: 2,
    status: "published",
    datePublished: "2026-10-14T19:00:00-05:00",
    dateModified: "2026-10-22T12:04:43-05:00",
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
    dateModified: "2026-10-29T18:00:00-05:00",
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
    slug: "timed-first-run-private-ai-model",
    href: "/writing/timed-first-run-private-ai-model/",
    title: "A Timed First Run of a Private AI Model with LocalDeploy",
    searchTitle: "How to Run an AI Model Locally on Your Own Computer: a Timed First Run with LocalDeploy",
    hook: "The first run of LocalDeploy on an empty computer was timed: a private model was answering after 2 minutes 14 seconds, and most of that time was the download.",
    description:
      "The first run of LocalDeploy on a computer with nothing installed for local AI, timed step by step: five steps, a private model answering after 2 minutes 14 seconds and the first token after 0.13 seconds.",
    seriesId: "local-ai",
    part: 1,
    status: "published",
    datePublished: "2026-12-06T18:00:00-06:00",
    dateModified: "2026-12-06T18:00:00-06:00",
    dateLabel: "December 6, 2026",
    readingTime: "4 min read",
    tags: ["Local AI", "LocalDeploy", "llama.cpp"],
    cover: {
      label: "First run, timed",
      metric: "2 min 14 s",
      caption: "Empty PC to a private model",
      note: "5 steps · first token in 0.13 s",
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
    slug: "llama-cpp-settings-local-model-speed",
    href: "/writing/llama-cpp-settings-local-model-speed/",
    title: "Effect of Three llama.cpp Settings on Local Model Speed",
    searchTitle: "llama.cpp Speed-Ups Measured on an RTX 5090: MTP Drafting, Prompt Cache and Direct Loading",
    hook: "MTP drafting, a saved prompt cache and direct loading were measured on an RTX 5090. Qwen3.8 27B generated about 2.4 times faster with the same output.",
    description:
      "The effect of three llama.cpp settings measured on an RTX 5090: MTP drafting (78-81 to 184-192 tokens per second), a saved prompt cache (18.7 s to 0.4 s after a restart) and direct loading (15.7 GB to 1.5 GB of RAM).",
    seriesId: "local-ai",
    part: 2,
    status: "published",
    datePublished: "2026-12-06T18:00:00-06:00",
    dateModified: "2026-12-06T18:00:00-06:00",
    dateLabel: "December 6, 2026",
    readingTime: "4 min read",
    tags: ["llama.cpp", "Speculative decoding", "LocalDeploy"],
    cover: {
      label: "MTP drafting, same GPU",
      metric: "2.4×",
      caption: "78–81 to 184–192 tokens/s",
      note: "Qwen3.8 27B · same output",
    },
  },
  {
    slug: "177b-moe-model-on-one-gaming-pc",
    href: "/writing/177b-moe-model-on-one-gaming-pc/",
    title: "Running a 177B Mixture-of-Experts Model on a Single Gaming PC",
    searchTitle: "Running a 177B Mixture-of-Experts Model on One RTX 5090 with Strata and LocalDeploy",
    hook: "Qwen3.8-Flash-Next is 84 GB even at about 3 bits per weight, and an RTX 5090 has 32 GB. With Strata, it generated 165 to 207 tokens per second.",
    description:
      "Qwen3.8-Flash-Next (176.9B parameters, about 6B active) on one RTX 5090 with 64 GB of RAM, served by Strata through LocalDeploy: 165 to 207 tokens per second with a 128K-token context.",
    seriesId: "local-ai",
    part: 3,
    status: "published",
    datePublished: "2026-12-06T18:00:00-06:00",
    dateModified: "2026-12-06T18:00:00-06:00",
    dateLabel: "December 6, 2026",
    readingTime: "4 min read",
    tags: ["Mixture of experts", "Strata", "LocalDeploy"],
    cover: {
      label: "Qwen3.8-Flash-Next",
      metric: "165–207",
      caption: "Tokens/s on one RTX 5090",
      note: "177B model · 84 GB file · 32 GB GPU",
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
