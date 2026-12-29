import Link from "next/link";
import PageMapDrawing from "@/components/work/PageMapDrawing";
import { getProjectBySlug, homeProjectSlugs } from "@/lib/data/projects";
import type { Project } from "@/lib/types";

export default function SelectedWork() {
  const platform = getProjectBySlug("newspaper-platform");
  const others = homeProjectSlugs
    .map(getProjectBySlug)
    .filter((p): p is Project => p !== undefined);

  return (
    <section className="wrap mt-24 sm:mt-32">
      <h2 className="heading">Recent work</h2>

      {platform && (
        <article className="mt-10">
          <h3 className="text-[1.5rem] font-bold tracking-[-0.02em]">{platform.title}</h3>
          <p className="mt-2 max-w-[64ch]">{platform.description}</p>
          <Link href="/work/newspaper-platform" className="link mt-3 mb-8 inline-block">
            Read the case study
          </Link>
          <PageMapDrawing />
        </article>
      )}

      <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {others.map((p) => (
          <article key={p.slug}>
            <h3 className="text-[1.2rem] font-bold tracking-[-0.015em] leading-snug">{p.title}</h3>
            <p className="mt-2 text-muted">{p.summary ?? p.description}</p>
            {p.hasCaseStudy && (
              <Link href={`/work/${p.slug}`} className="link mt-3 inline-block">
                Read the case study
              </Link>
            )}
          </article>
        ))}
      </div>

      <Link href="/work" className="link mt-12 inline-block text-[1.1rem]">
        All projects
      </Link>
    </section>
  );
}
