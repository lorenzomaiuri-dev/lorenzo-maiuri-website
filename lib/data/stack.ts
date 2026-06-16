import type { StackGroup } from "@/lib/types";

export const stackGroups: StackGroup[] = [
  {
    label: "AI, ML & LLMOps",
    primary: true,
    items: [
      { name: "PyTorch", core: true },
      { name: "Hugging Face / Transformers", core: true },
      { name: "LangChain / LlamaIndex", core: true },
      { name: "LangSmith / Phoenix" },
      { name: "vLLM / Ollama" },
      { name: "Qdrant / pgvector" },
      { name: "MLflow / Weights & Biases" },
      { name: "scikit-learn / pandas / polars" },
    ],
  },
  {
    label: "Backend & Data",
    items: [
      { name: "Python", core: true },
      { name: "TypeScript / Node.js", core: true },
      { name: "PostgreSQL & Redis", core: true },
      { name: "FastAPI" },
      { name: ".NET / C# / Go" },
      { name: "gRPC / REST / GraphQL" },
      { name: "Apache Kafka / RabbitMQ" },
      { name: "Apache Airflow" },
    ],
  },
  {
    label: "Infra & Cloud",
    items: [
      { name: "AWS", core: true },
      { name: "Docker", core: true },
      { name: "Terraform", core: true },
      { name: "GCP" },
      { name: "Azure" },
      { name: "Cloudflare" },
      { name: "Kubernetes" },
      { name: "GitHub Actions CI/CD" },
    ],
  },
];

export const stackIntro =
  "Core: Python · TypeScript · LlamaIndex / LangChain · AWS · PostgreSQL & Redis — everything else as needed.";
