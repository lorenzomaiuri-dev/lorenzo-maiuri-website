import type { HuggingFaceModel, Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "news-chatbot",
    title: "Cloud-native news chatbot",
    tags: "AI · agents · cloud",
    categories: ["ai-agents"],
    status: "live",
    type: "client",
    client: "major IT news outlet",
    role: "lead engineer",
    year: "2025",
    duration: "ongoing",
    description:
      "Real-time news summarization and conversational discovery for one of Italy's major digital outlets. Multi-agent architecture with persistent memory, streaming responses, and semantic retrieval over a live editorial corpus.",
    stack: [
      "Next.js",
      "FastAPI",
      "LlamaIndex",
      "Gemini",
      "Firestore",
      "GCP",
      "Docker",
      "GitHub Actions",
    ],
    metrics: [
      { value: "8M+", label: "monthly readers of the publisher" },
      { value: "cited", label: "answers grounded in the archive" },
      { value: "GCP", label: "serverless on Cloud Run" },
      { value: "live", label: "real-time news corpus" },
    ],
    featured: true,
    hasCaseStudy: true,
    caseStudy: {
      challenge:
        "News consumption is fragmented. Readers want context fast — what happened, why it matters, what to read next — but the editorial product is still organized as a stream of articles. The client needed a conversational layer on top of their content that could summarize, compare, and recommend across their entire live corpus, plus surface trending topics from outside their archive — without producing hallucinations or stale answers.\n\nThe hard constraints were three: low latency at scale (conversation is unusable past a few seconds), strict factual grounding in the client's editorial archive (no LLM guesses), and predictable infrastructure cost at unknown traffic shapes — peaks driven by breaking news, not by user growth curves.",
      pullQuote:
        '"A news chatbot that hallucinates is a liability. The architecture had to make hallucination structurally hard, not just statistically rare."',
      approach:
        "The system runs as a multi-agent orchestration on Google Cloud. A coordinator agent receives the user query, dispatches to specialized retrieval, generation, and trending-detection agents, and streams the synthesized response back. Retrieval happens against a continuously indexed corpus of editorial content — updated in near-real-time as the newsroom publishes. A separate path detects trending topics from public sources and cross-references them with the archive, so the bot can suggest relevant reads beyond the question asked.\n\nEvery answer is grounded in retrieved snippets with explicit citations. The generation agent runs with a strict retrieval-or-refuse policy: if no relevant context is found, the bot says so rather than fabricating.",
      architecture: {
        title: "High-level architecture",
        hint: "// simplified",
        flow: [
          { icon: "user", name: "USER QUERY", description: "web / mobile" },
          {
            icon: "network",
            name: "COORDINATOR",
            description: "multi-agent\nrouting",
            highlight: true,
          },
          { icon: "message", name: "STREAMED REPLY", description: "with citations" },
        ],
        subNodes: [
          { label: "RETRIEVAL", description: "semantic search · Firestore vectors" },
          { label: "GENERATION", description: "Gemini grounded · refuse if empty" },
          { label: "TRENDING", description: "external signals · cross-referenced" },
        ],
      },
      decisions: [
        {
          num: "// 01",
          title: "GCP-native over multi-cloud",
          description:
            "Cloud Run + Firestore + Gemini share the same provider, the same auth, the same observability surface. The simplicity savings — one IAM model, one billing surface, one tracing stack — outweighed any portability concern for a system this opinionated about its LLM.",
        },
        {
          num: "// 02",
          title: "Semantic chunking, not paragraph chunking",
          description:
            "Articles were split by editorial unit (lede, body sections, pull quotes), not by fixed token windows. Retrieval quality improved measurably because the LLM received self-contained context units instead of fragments.",
        },
        {
          num: "// 03",
          title: "Streaming responses by default",
          description:
            "Perceived latency drops dramatically when the first token lands fast. The orchestrator streams the LLM output through FastAPI's SSE channel — users see the answer forming, not a spinner.",
        },
        {
          num: "// 04",
          title: "Hard refusal policy on empty retrieval",
          description:
            'When no relevant article is found, the bot refuses to answer rather than fall back to general world knowledge. This single rule eliminated the entire class of "confidently wrong about Italian news" failure modes.',
        },
      ],
      results: [
        {
          value: "8M+",
          label: "monthly readers of the publisher",
          context: "deployed across the publisher's flagship product",
          headline: true,
        },
        {
          value: "streamed",
          label: "answers shown as they are written",
          context: "tokens sent over SSE from the first one",
          headline: true,
        },
        {
          value: "serverless",
          label: "no servers to manage",
          context: "Cloud Run + Firestore",
        },
        {
          value: "live corpus",
          label: "real-time indexing",
          context: "newsroom publishes → bot answers in minutes",
        },
      ],
      retrospective:
        'The semantic chunking pass was implemented after the first quality complaints from the editorial team. In hindsight, investing in retrieval quality early would have saved roughly six weeks of prompt-engineering bandaids trying to compensate for noisy context. The mantra "retrieval beats prompting" feels obvious now, but only after the fact.\n\nThe second lesson is on cost observability: LLM token spend is non-trivial to forecast when traffic is bursty and questions vary wildly in retrieval depth. I\'d build the cost-per-conversation dashboard before launch, not after.',
      stack: [
        { label: "AI / Orchestration", items: ["LlamaIndex", "Gemini", "Vertex AI"] },
        { label: "Backend", items: ["Python", "FastAPI", "SSE streaming"] },
        { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind"] },
        { label: "Infra", items: ["GCP Cloud Run", "Firestore", "GitHub Actions"] },
      ],
    },
  },

  {
    slug: "news-ingestion-rag",
    title: "AI news ingestion & RAG platform",
    tags: "AI · RAG · SaaS · cloud",
    categories: ["ai-agents"],
    status: "delivered",
    type: "client",
    client: "B2B SaaS · multi-tenant",
    role: "lead engineer",
    year: "2025",
    description:
      "Multi-tenant SaaS that ingests news from arbitrary RSS and JSON feeds, enriches them with topic extraction and metadata, and stores both content and vector embeddings on S3. The conversational layer combines tool-use and RAG dynamically — the agent decides whether to query structured filters or semantic retrieval based on the question.",
    result: "→ Tens of thousands of articles/day · seconds-scale response",
    stack: [
      "Next.js",
      "TypeScript",
      "Vercel AI SDK",
      "AWS Bedrock",
      "S3 Vectors",
      "Terraform",
      "AWS",
    ],
  },

  {
    slug: "expirations-document-ai",
    title: "Document AI for expiration tracking",
    tags: "Vision LLM · mobile AI",
    categories: ["ai-agents"],
    status: "delivered",
    type: "client",
    client: "consumer mobile app",
    role: "lead engineer",
    year: "2025",
    description:
      "Backend AI service for a Flutter mobile app that extracts expiration dates from photos of receipts, medical prescriptions, and ID documents. Categorizes the document type, extracts the relevant date, and syncs it back to the user's calendar — all with data residency guarantees via Bedrock.",
    result: "→ Photo-to-calendar in seconds · private inference",
    stack: ["Python", "FastAPI", "LangChain", "AWS Bedrock", "Vision LLMs", "Flutter (client)"],
  },

  {
    slug: "lorenzobot",
    title: "LorenzoBot",
    tags: "AI · agents · personal",
    categories: ["ai-agents"],
    status: "live",
    type: "personal",
    client: "self",
    role: "solo",
    year: "2025",
    description:
      "Cloud-native AI assistant integrated into this website. Provides accurate, context-aware information about my work using multi-agent reasoning, persistent memory, and Gemini orchestration.",
    result: "→ Powering the chat on lorenzomaiuri.dev",
    stack: ["LlamaIndex", "Gemini", "FastAPI", "Firestore", "GCP"],
  },

  {
    slug: "bert-gdpr",
    title: "BERT GDPR classifier",
    tags: "NLP · fine-tuning",
    categories: ["nlp-ml"],
    status: "live",
    type: "client",
    client: "B2B Enterprise",
    role: "lead engineer",
    year: "2024",
    description:
      "Fine-tuned BERT for personal data detection, deployed into a B2B production platform for GDPR compliance workflows.",
    result: "→ 85% accuracy · 90% less review time",
    stack: ["PyTorch", "BERT", "HuggingFace", ".NET"],
  },

  {
    slug: "data-warehouse-modernization",
    title: "Data warehouse modernization",
    tags: "Data · infra",
    categories: ["data-infra"],
    status: "delivered",
    type: "client",
    client: "B2B Enterprise",
    role: "lead engineer",
    year: "2023–2024",
    description:
      "Oracle → PostgreSQL migration with full ETL rewrite on Airflow and CI/CD pipeline. Restructured the warehouse model and documented downstream consumers throughout the transition.",
    result: "→ 100% cost reduction · 20% faster queries",
    stack: ["PostgreSQL", "Oracle", "Airflow", "Docker", "dbt"],
  },

  {
    slug: "logistics-anomaly",
    title: "Logistics anomaly dashboard",
    tags: "ML · ops dashboard",
    categories: ["data-infra"],
    status: "delivered",
    type: "client",
    client: "B2B Enterprise",
    role: "lead engineer",
    year: "2023",
    description:
      "Real-time cost control dashboard for logistics operations with ML-based anomaly detection on shipment data. Surfaces outliers and pricing irregularities automatically.",
    result: "→ 70% reduction in manual checking time",
    stack: ["Python", "scikit-learn", "PowerBI", "PostgreSQL"],
  },

  {
    slug: "order-prioritization",
    title: "Order prioritization engine",
    tags: "ML · prioritization",
    categories: ["data-infra"],
    status: "delivered",
    type: "client",
    client: "B2B Enterprise",
    role: "software engineer",
    year: "2023",
    description:
      "ML-based prioritization system integrated into a B2B platform. Ranks incoming orders by urgency and downstream impact, accelerating processing for time-critical requests.",
    result: "→ 20% faster processing for critical orders",
    stack: ["scikit-learn", "Python", ".NET"],
  },

  {
    slug: "histopathologic-cancer-cnn",
    title: "Histopathologic cancer CNN",
    tags: "CV · open source",
    categories: ["nlp-ml", "open-source"],
    status: "delivered",
    type: "open-source",
    role: "author",
    year: "2025",
    description:
      "Deep learning classifier for metastatic tissue in lymph node scans. Public on HuggingFace.",
    result: "→ Published · HuggingFace Hub",
    stack: ["PyTorch", "CNN", "Kaggle"],
  },

  {
    slug: "dante-gpt",
    title: "DanteGPT",
    tags: "LLM · generative",
    categories: ["nlp-ml", "open-source"],
    status: "delivered",
    type: "open-source",
    role: "author",
    year: "2024",
    description:
      "GPT-2 fine-tuned on Divina Commedia to generate text in Dante's poetic style and themes.",
    result: "→ Open model · HuggingFace",
    stack: ["GPT-2", "fine-tuning", "HuggingFace"],
  },
];

export const homeGridProjectSlugs = [
  "news-ingestion-rag",
  "expirations-document-ai",
  "bert-gdpr",
  "data-warehouse-modernization",
];

export const huggingFaceModels: HuggingFaceModel[] = [
  {
    tag: "Computer vision · CNN",
    name: "histoplastic-cancer-CNN",
    description:
      "Deep learning classifier for metastatic tissue detection on lymph node histopathology scans. Kaggle competition baseline.",
    footer: "PyTorch · CNN",
    year: "2025",
    url: "https://huggingface.co/maiurilorenzo/histoplastic-cancer-CNN-classifier",
  },
  {
    tag: "LLM · fine-tuning",
    name: "dante-gpt",
    description:
      "GPT-2 fine-tuned on the Divina Commedia to generate text in Dante Alighieri's poetic style and themes.",
    footer: "GPT-2 · fine-tuning",
    year: "2024",
    url: "https://huggingface.co/maiurilorenzo/dante-gpt",
  },
  {
    tag: "NLP · classification",
    name: "misogyny-detection-it",
    description:
      "Fine-tuned BERT for misogyny detection in Italian text. Binary classification on a domain-specific corpus.",
    footer: "BERT · Italian NLP",
    year: "2024",
    url: "https://huggingface.co/maiurilorenzo/misogyny-detection-it",
  },
  {
    tag: "Multimodal · agent",
    name: "smolagent-gaia",
    description:
      "Custom multimodal agent on the GAIA benchmark, built during the HuggingFace Agents Course — Certificate of Excellence.",
    footer: "SmolAgent · GPT-4",
    year: "2025",
    url: "https://huggingface.co/maiurilorenzo/smolagent-gaia",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProject(): Project {
  return projects.find((p) => p.featured)!;
}

export function getHomeGridProjects(): Project[] {
  return homeGridProjectSlugs.map((slug) => projects.find((p) => p.slug === slug)!);
}
