import { IconMessageChatbot, IconServer2, IconStack2 } from "@tabler/icons-react";
import Link from "next/link";

const LAYERS = [
  {
    name: "AI",
    Icon: IconMessageChatbot,
    text: "Agents, retrieval over private documents, models that read photos and text. I care about where the answer comes from and what happens when there isn't one.",
    proof: { label: "News chatbot", href: "/work/news-chatbot" },
    tools: "LangChain, LlamaIndex, Bedrock, Gemini, PyTorch",
  },
  {
    name: "Backend",
    Icon: IconServer2,
    text: "The part that does the work: APIs, processing pipelines, databases, integrations with systems that were there before.",
    proof: { label: "Data warehouse migration", href: "/work#data-warehouse-modernization" },
    tools: "Python, FastAPI, TypeScript, PostgreSQL, Airflow",
  },
  {
    name: "Platform",
    Icon: IconStack2,
    text: "Infrastructure as code, releases, monitoring. The same product installed in different companies' clouds without starting over each time.",
    proof: { label: "Digital newspaper platform", href: "/work/newspaper-platform" },
    tools: "Kubernetes, Argo, Terraform, Helm, AWS, GCP",
  },
];

export default function Layers() {
  return (
    <section className="band">
      <div className="wrap py-16 sm:py-20">
        <h2 className="heading max-w-[24ch]">
          The model is one layer. I also build the ones underneath.
        </h2>
        <ul className="mt-9 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {LAYERS.map(({ name, Icon, text, tools, proof }) => (
            <li key={name}>
              <Icon size={32} className="text-accent" aria-hidden="true" />
              <h3 className="mt-3 text-[1.15rem] font-extrabold">{name}</h3>
              <p className="mt-1.5 text-muted">{text}</p>
              <p className="mt-3">{tools}</p>
              <Link href={proof.href} className="link mt-3 inline-block">
                {proof.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
