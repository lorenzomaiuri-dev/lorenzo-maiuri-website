import Link from "next/link";

const LAYERS = [
  {
    name: "AI",
    text: "Agents, retrieval over private documents, models that read photos and text. I care about where the answer comes from and what happens when there isn't one.",
    proof: { label: "News chatbot", href: "/work/news-chatbot" },
    tools: "LangChain, LlamaIndex, Bedrock, Gemini, PyTorch",
  },
  {
    name: "Backend",
    text: "The part that does the work: APIs, processing pipelines, databases, integrations with systems that were there before.",
    proof: { label: "Data warehouse migration", href: "/work#data-warehouse-modernization" },
    tools: "Python, FastAPI, TypeScript, PostgreSQL, Airflow",
  },
  {
    name: "Platform",
    text: "Infrastructure as code, releases, monitoring. The same product installed in different companies' clouds without starting over each time.",
    proof: { label: "Digital newspaper platform", href: "/work/newspaper-platform" },
    tools: "Kubernetes, Argo, Terraform, Helm, AWS, GCP",
  },
];

/** The stack, drawn top to bottom: each layer sits on the one below. */
export default function Layers() {
  return (
    <section className="wrap mt-20 sm:mt-28">
      <h2 className="heading max-w-[22ch]">
        The model is one layer. I also build the ones underneath.
      </h2>
      <div className="mt-8 border-b border-line">
        {LAYERS.map((layer) => (
          <div
            key={layer.name}
            className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[13rem_1fr_17rem]"
          >
            <h3 className="text-[1.3rem] font-medium tracking-[-0.015em]">{layer.name}</h3>
            <p className="max-w-[52ch]">{layer.text}</p>
            <div className="text-[0.95rem]">
              <p className="text-muted">{layer.tools}</p>
              <Link href={layer.proof.href} className="link mt-2 inline-block">
                {layer.proof.label}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
