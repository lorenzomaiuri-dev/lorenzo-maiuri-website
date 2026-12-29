import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchDiagram from "@/components/case-study/ArchDiagram";
import PageHeader from "@/components/layout/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import PageMapDrawing from "@/components/work/PageMapDrawing";
import PlatformDiagram from "@/components/work/PlatformDiagram";
import { getProjectBySlug, projects } from "@/lib/data/projects";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.filter((p) => p.hasCaseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return {};
  return pageMetadata({
    path: `/work/${slug}`,
    title: p.title,
    description: p.summary ?? p.description,
    image: { title: p.title, subtitle: "Case study" },
    type: "article",
  });
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-5 md:grid-cols-[13rem_1fr]">
      <h2 className="text-[1.3rem] font-medium tracking-[-0.015em] leading-tight">{title}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return (
    <div className="max-w-[64ch] space-y-4 text-[1.08rem]">
      {text
        .split("\n\n")
        .filter(Boolean)
        .map((p) => (
          <p key={p}>{p}</p>
        ))}
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);

  if (!p?.hasCaseStudy || !p.caseStudy) notFound();

  const cs = p.caseStudy;
  const url = `${SITE_URL}/work/${slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Work", item: `${SITE_URL}/work` },
      { "@type": "ListItem", position: 2, name: p.title, item: url },
    ],
  };

  const techArticleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: p.title,
    description: p.description,
    author: { "@type": "Person", name: SITE_NAME },
    datePublished: `${p.year.slice(0, 4)}-01-01`,
    image: `${SITE_URL}/og?${new URLSearchParams({ title: p.title, subtitle: "Case study" })}`,
    keywords: p.tags,
    url,
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema, techArticleSchema]} />
      <PageHeader title={p.title}>
        <p>{p.description}</p>
        <p className="mt-4 text-[1rem]">
          For {p.client}. {p.duration === "ongoing" ? `Since ${p.year}` : p.year}, as {p.role}.
        </p>
      </PageHeader>

      {slug === "newspaper-platform" && (
        <div className="wrap mt-12">
          <PageMapDrawing />
        </div>
      )}

      <div className="wrap mt-16 sm:mt-20 space-y-16">
        <Section title="The problem">
          <Prose text={cs.challenge} />
          {cs.pullQuote && (
            <p className="mt-8 max-w-[34ch] text-[1.4rem] font-medium leading-snug tracking-[-0.02em]">
              {cs.pullQuote}
            </p>
          )}
        </Section>

        <Section title="How it works">
          <Prose text={cs.approach} />
          {cs.architecture && <ArchDiagram data={cs.architecture} />}
          {slug === "newspaper-platform" && (
            <div className="mt-10">
              <PlatformDiagram />
            </div>
          )}
        </Section>

        <Section title="Decisions">
          <dl className="space-y-7">
            {cs.decisions.map((d) => (
              <div key={d.title}>
                <dt className="text-[1.15rem] font-bold">{d.title}</dt>
                <dd className="mt-1 max-w-[64ch]">{d.description}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title={p.status === "in-progress" ? "Where it stands" : "In production"}>
          <ul className="space-y-3 text-[1.08rem]">
            {cs.results.map((r) => (
              <li key={r.value} className="max-w-[64ch]">
                <strong className="font-bold">{r.value}:</strong> {r.label}.
                {r.context && ` ${r.context}.`}
              </li>
            ))}
          </ul>
        </Section>

        {cs.retrospective && (
          <Section title="What I'd do differently">
            <Prose text={cs.retrospective} />
          </Section>
        )}

        <Section title="Built with">
          <dl className="space-y-1.5">
            {cs.stack.map((g) => (
              <div key={g.label} className="grid gap-x-6 sm:grid-cols-[11rem_1fr]">
                <dt className="text-muted">{g.label}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Link href="/work" className="link inline-block text-[1.1rem]">
          All projects
        </Link>
      </div>
    </>
  );
}
