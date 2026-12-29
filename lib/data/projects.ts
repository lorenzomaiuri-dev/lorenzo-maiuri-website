import type { HuggingFaceModel, Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "newspaper-platform",
    title: "Digital newspaper platform",
    tags: "Platform · backend · web",
    categories: ["platform"],
    status: "in-progress",
    type: "client",
    client: "newspaper publishers",
    role: "platform and backend engineer",
    year: "2025",
    duration: "ongoing",
    description:
      "Readers browse the newspaper page by page, on the web or in the app, and tap an article to open it. I built the shared infrastructure, the backend that turns newspaper pages into tappable articles, and the first version of the web app. Each publisher runs it in their own cloud account.",
    summary:
      "Readers browse the newspaper as printed and tap an article to open it. I built the shared infrastructure, the processing backend and the first version of the web app.",
    result: "One codebase, installed in each customer's AWS or GCP account",
    stack: [
      "Python",
      "React",
      "Kubernetes",
      "Argo CD, Workflows and Events",
      "Terraform",
      "Helm",
      "PostgreSQL",
      "Elasticsearch",
      "Traefik",
      "Ory Hydra",
      "OpenTelemetry",
      "Mimir",
    ],
    hasCaseStudy: true,
    caseStudy: {
      challenge:
        "Newspapers still design every edition as a set of printed pages, and many readers want to browse it that way. On a screen a page is just a picture, though: the text is small, and nothing tells the software where one article ends and the next begins.\n\nThe platform also had to be a product, not a single project. It started with one publisher, but it was meant to be sold to others, each with its own cloud account, on AWS or GCP. Some of them reach more than 8 million readers a month.",
      approach:
        "When a publisher delivers an edition, the Python backend processes the pages and works out the area of each article. The web and mobile apps use those areas to make the page interactive: readers browse it as printed, tap an article and read it on its own.\n\nAll of it runs on Kubernetes, inside the publisher's own cloud account. PostgreSQL holds the data, Elasticsearch handles search, Ory Hydra takes care of login and Traefik routes the traffic.\n\nI built the shared infrastructure, the processing backend and the first version of the web app. A dedicated web developer then took over the interface.",
      decisions: [
        {
          title: "Kubernetes instead of each cloud's own services",
          description:
            "Customers choose between AWS and GCP. Building on Kubernetes keeps the application the same on both, and leaves only the layer underneath to differ.",
        },
        {
          title: "One generic product, no copies per customer",
          description:
            "Terraform and Helm describe the infrastructure and the application once. A new customer is a new installation, not a new codebase.",
        },
        {
          title: "Releases and jobs through Argo",
          description:
            "Argo CD keeps each installation aligned with what is in Git. Argo Workflows and Events run the jobs and start them when something happens.",
        },
        {
          title: "Monitoring in every installation",
          description:
            "Each one comes with OpenTelemetry, and with Mimir in place of Prometheus for metrics.",
        },
      ],
      results: [
        {
          value: "More than one publisher",
          label: "the product built for the first is already being sold to others",
        },
        {
          value: "Two clouds",
          label: "it runs in customers' AWS and GCP accounts",
        },
        {
          value: "Still growing",
          label: "development continues, and I still work on it",
        },
      ],
      stack: [
        { label: "Backend", items: ["Python", "PostgreSQL", "Elasticsearch", "Ory Hydra"] },
        { label: "Frontend", items: ["React"] },
        {
          label: "Platform",
          items: ["Kubernetes", "Argo CD, Workflows and Events", "Terraform", "Helm", "Traefik"],
        },
        { label: "Monitoring", items: ["OpenTelemetry", "Mimir"] },
      ],
    },
  },

  {
    slug: "news-chatbot",
    title: "News chatbot",
    tags: "AI · agents · cloud",
    categories: ["ai-agents"],
    status: "live",
    type: "client",
    client: "a major Italian publisher",
    role: "lead engineer",
    year: "2025",
    duration: "ongoing",
    description:
      "Readers ask about the news and get answers based on the publisher's own articles, with links to the sources. When no article supports an answer, the bot says so.",
    summary:
      "Readers ask about the news and get answers based on the publisher's own articles, with links to the sources.",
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
    hasCaseStudy: true,
    caseStudy: {
      challenge:
        "Readers want context quickly: what happened, why it matters, what to read next. A news site gives them a stream of articles. The client wanted a way to ask questions across the whole archive, get summaries and comparisons, and discover related stories, including topics trending elsewhere.\n\nThree things made it hard. Answers had to arrive fast enough for a conversation. They could only rely on the publisher's articles. And costs had to stay predictable even though traffic follows breaking news.",
      pullQuote:
        "A news chatbot that makes things up is a liability. When it finds no article, it has to say so.",
      approach:
        "A coordinator agent reads the question and hands it to the agents it needs: one searches the archive, one writes the answer, one looks at trending topics. The answer is streamed back as it's written. The archive is re-indexed continuously while the newsroom publishes, and trending topics from public sources are matched against it to suggest further reading.\n\nEvery answer links to the articles it used. If the search finds nothing relevant, the bot says it doesn't know.",
      architecture: {
        title: "How a question becomes an answer",
        flow: [
          { name: "Question", description: "web or mobile" },
          {
            name: "Coordinator",
            description: "picks the agents to use",
          },
          { name: "Answer", description: "streamed, with links to the articles" },
        ],
        subNodes: [
          { label: "Retrieval", description: "semantic search on Firestore" },
          { label: "Generation", description: "Gemini, or a refusal if nothing is found" },
          { label: "Trending", description: "outside topics matched to the archive" },
        ],
      },
      decisions: [
        {
          title: "Everything on Google Cloud",
          description:
            "Cloud Run, Firestore and Gemini share the same permissions, billing and monitoring. That was worth more to us than being able to move to another provider.",
        },
        {
          title: "Articles split by section",
          description:
            "Each article is divided into its natural parts, such as the opening, the body sections and the quotes, instead of blocks of fixed length. The model gets passages that make sense on their own, and answers improved.",
        },
        {
          title: "Answers streamed from the first word",
          description:
            "People see the answer forming instead of waiting for all of it, so the wait feels much shorter.",
        },
        {
          title: "No article, no answer",
          description:
            "When nothing relevant is found, the bot doesn't fall back on what the model remembers. Wrong but confident answers about the news were the main risk, and this rule addresses them directly.",
        },
      ],
      results: [
        {
          value: "Streamed",
          label: "answers shown as they are written",
          context: "Tokens go out over SSE from the first one",
        },
        {
          value: "Serverless",
          label: "no servers to manage",
          context: "It runs on Cloud Run and Firestore",
        },
        {
          value: "Live archive",
          label: "indexed as the newsroom publishes",
          context: "New articles can be used within minutes",
        },
      ],
      retrospective:
        "We only split articles by section after the editorial team complained about the quality of the first answers. I'd start there next time. Before that change we spent a lot of effort adjusting prompts to make up for poor search results.\n\nI'd also build the cost dashboard before launch. Spending on the model is hard to predict when traffic comes in bursts and some questions need far more searching than others.",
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
    title: "Multi-tenant RAG platform",
    tags: "AI · RAG · SaaS · cloud",
    categories: ["ai-agents"],
    status: "delivered",
    type: "client",
    client: "a B2B software company",
    role: "lead engineer",
    year: "2025",
    description:
      "A SaaS that collects news from RSS and JSON feeds, extracts topics and metadata, and stores text and embeddings on S3. An agent decides for each question whether to use structured filters, semantic search or both.",
    summary:
      "Collects and indexes news from many sources. An agent picks between filters and semantic search for each question.",
    result: "All the infrastructure is in Terraform, so new tenants need no manual setup",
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
    title: "Expiry dates from photos",
    tags: "Vision LLM · mobile AI",
    categories: ["ai-agents"],
    status: "delivered",
    type: "client",
    client: "a consumer app",
    role: "lead engineer",
    year: "2025",
    description:
      "The AI service behind a mobile app. It takes a photo of a receipt, a prescription or an ID, works out what it is, finds the expiry date and sends it to the user's calendar.",
    summary:
      "Takes a photo of a receipt, a prescription or an ID, finds the expiry date and adds it to the calendar.",
    result: "Images are processed inside the client's AWS account",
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
      "The assistant on this website. It answers questions about my work by searching my projects, and links to what it used. The code is open source.",
    stack: ["LlamaIndex", "Gemini", "FastAPI", "Firestore", "GCP"],
  },

  {
    slug: "bert-gdpr",
    title: "Personal data detection",
    tags: "NLP · fine-tuning",
    categories: ["ai-agents"],
    status: "live",
    type: "client",
    client: "a B2B company",
    role: "lead engineer",
    year: "2024",
    description:
      "A fine-tuned BERT model that finds personal data in order notes, built into a B2B platform for GDPR compliance. Operators review only the notes it flags.",
    stack: ["PyTorch", "BERT", "HuggingFace", ".NET"],
  },

  {
    slug: "data-warehouse-modernization",
    title: "Data warehouse migration",
    tags: "Data · infra",
    categories: ["data-infra"],
    status: "delivered",
    type: "client",
    client: "a B2B company",
    role: "lead engineer",
    year: "2023–2024",
    description:
      "Moved the warehouse from Oracle to PostgreSQL, rewrote the ETL on Airflow, restructured the data model and added CI/CD.",
    result: "No more Oracle licences",
    stack: ["PostgreSQL", "Oracle", "Airflow", "Docker", "dbt"],
  },

  {
    slug: "logistics-anomaly",
    title: "Shipping cost anomalies",
    tags: "ML · ops dashboard",
    categories: ["data-infra"],
    status: "delivered",
    type: "client",
    client: "a B2B company",
    role: "lead engineer",
    year: "2023",
    description:
      "A dashboard that uses machine learning to spot unusual shipping costs, so the finance team checks only those.",
    stack: ["Python", "scikit-learn", "PowerBI", "PostgreSQL"],
  },

  {
    slug: "order-prioritization",
    title: "Order prioritisation",
    tags: "ML · prioritization",
    categories: ["data-infra"],
    status: "delivered",
    type: "client",
    client: "a B2B company",
    role: "software engineer",
    year: "2023",
    description:
      "A model inside a B2B platform that ranks incoming orders, so urgent ones are handled first.",
    stack: ["scikit-learn", "Python", ".NET"],
  },
];

export const homeProjectSlugs = ["news-chatbot", "news-ingestion-rag", "expirations-document-ai"];

export const huggingFaceModels: HuggingFaceModel[] = [
  {
    tag: "Computer vision · CNN",
    name: "histoplastic-cancer-CNN",
    description: "Finds metastatic tissue in lymph node scans. A Kaggle competition baseline.",
    footer: "PyTorch · CNN",
    year: "2025",
    url: "https://huggingface.co/maiurilorenzo/histoplastic-cancer-CNN-classifier",
  },
  {
    tag: "LLM · fine-tuning",
    name: "dante-gpt",
    description:
      "GPT-2 fine-tuned on the Divine Comedy. It writes in Dante's style, not always in his metre.",
    footer: "GPT-2 · fine-tuning",
    year: "2024",
    url: "https://huggingface.co/maiurilorenzo/dante-gpt",
  },
  {
    tag: "NLP · classification",
    name: "misogyny-detection-it",
    description: "A BERT model that detects misogyny in Italian text.",
    footer: "BERT · Italian NLP",
    year: "2024",
    url: "https://huggingface.co/maiurilorenzo/misogyny-detection-it",
  },
  {
    tag: "Multimodal · agent",
    name: "smolagent-gaia",
    description:
      "A multimodal agent for the GAIA benchmark, built during the Hugging Face Agents Course.",
    footer: "SmolAgent · GPT-4",
    year: "2025",
    url: "https://huggingface.co/maiurilorenzo/smolagent-gaia",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
