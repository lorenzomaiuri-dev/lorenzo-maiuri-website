import Link from "next/link";
import { getProjectBySlug, homeProjectSlugs } from "@/lib/data/projects";
import type { Project } from "@/lib/types";

export default function SelectedWork() {
  const selected = ["newspaper-platform", ...homeProjectSlugs]
    .map(getProjectBySlug)
    .filter((p): p is Project => p !== undefined);

  return (
    <section className="wrap py-16 sm:py-20">
      <h2 className="heading">Recent work</h2>
      <ul className="mt-9 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {selected.map((p) => (
          <li key={p.slug}>
            <h3 className="text-[1.3rem] font-extrabold leading-snug">{p.title}</h3>
            <p className="mt-2 text-muted">{p.summary ?? p.description}</p>
            {p.hasCaseStudy && (
              <Link href={`/work/${p.slug}`} className="link mt-3 inline-block">
                Read the case study
              </Link>
            )}
          </li>
        ))}
      </ul>
      <Link href="/work" className="link mt-10 inline-block text-[1.1rem]">
        See all projects
      </Link>
    </section>
  );
}
