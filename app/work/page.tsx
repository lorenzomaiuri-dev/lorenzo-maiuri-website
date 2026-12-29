import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PlatformDiagram from "@/components/work/PlatformDiagram";
import { huggingFaceModels, projects } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/site";
import type { Project, ProjectCategory } from "@/lib/types";

export const metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description: "Projects by Lorenzo Maiuri: cloud platforms, backends, AI systems and open models.",
  image: { title: "Work", subtitle: "Platforms, backends, AI systems and open models" },
});

const GROUPS: { category: ProjectCategory; title: string }[] = [
  { category: "platform", title: "Platform" },
  { category: "ai-agents", title: "AI" },
  { category: "data-infra", title: "Backend and data" },
];

const STATUS: Record<Project["status"], string> = {
  "in-progress": "in progress",
  live: "in use",
  delivered: "delivered",
};

function ProjectEntry({ project: p }: { project: Project }) {
  return (
    <article
      id={p.slug}
      className="scroll-mt-8 border-t border-line pt-6 first:border-0 first:pt-0"
    >
      <h3 className="text-[1.45rem] font-bold tracking-[-0.02em] leading-tight">{p.title}</h3>
      <p className="mt-1 text-[0.95rem] text-muted">
        {p.duration === "ongoing" ? `Since ${p.year}` : p.year}, {STATUS[p.status]}
        {p.client && p.type === "client" ? `, for ${p.client}` : ""}
      </p>
      <p className="mt-3 max-w-[62ch]">{p.description}</p>
      {p.result && <p className="mt-2 max-w-[62ch] font-semibold">{p.result}.</p>}
      <p className="mt-3 max-w-[70ch] text-[0.95rem] text-muted">{p.stack.join(", ")}</p>
      {p.hasCaseStudy && (
        <Link href={`/work/${p.slug}`} className="link mt-3 inline-block font-semibold">
          Read the case study
        </Link>
      )}
      {p.slug === "lorenzobot" && (
        <Link href="/chat" className="link mt-3 inline-block font-semibold">
          Try it
        </Link>
      )}
      {p.slug === "newspaper-platform" && (
        <div className="mt-7">
          <PlatformDiagram />
        </div>
      )}
    </article>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHeader title="Work">
        Most of these were built for clients, so names and some details are left out.
      </PageHeader>

      <div className="wrap mt-16 sm:mt-20 space-y-20">
        {GROUPS.map((group) => (
          <section key={group.category} className="grid gap-x-12 gap-y-7 md:grid-cols-[13rem_1fr]">
            <h2 className="heading">{group.title}</h2>
            <div className="min-w-0 space-y-8">
              {projects
                .filter((p) => p.categories.includes(group.category))
                .map((p) => (
                  <ProjectEntry key={p.slug} project={p} />
                ))}
            </div>
          </section>
        ))}

        <section className="grid gap-x-12 gap-y-7 md:grid-cols-[13rem_1fr]">
          <h2 className="heading">Open models</h2>
          <ul className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {huggingFaceModels.map((m) => (
              <li key={m.name}>
                <a
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-bold text-[1.1rem]"
                >
                  {m.name}
                </a>
                <p className="mt-1.5">{m.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
