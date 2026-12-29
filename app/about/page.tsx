import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { profile } from "@/lib/data/profile";
import { DESCRIPTION, pageMetadata, ROLE, SITE_URL } from "@/lib/site";
import type { TimelineItem } from "@/lib/types";

export const metadata = pageMetadata({
  path: "/about",
  title: "About",
  description:
    "Lorenzo Maiuri, AI & Platform Engineer. Background, education, certifications and how I work.",
  image: { title: "About Lorenzo", subtitle: ROLE },
});

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/about`,
  mainEntity: {
    "@type": "Person",
    name: profile.meta.name,
    jobTitle: ROLE,
    description: DESCRIPTION,
    url: SITE_URL,
  },
};

function History({ title, items }: { title: string; items: TimelineItem[] }) {
  return (
    <section className="grid gap-x-12 gap-y-7 md:grid-cols-[13rem_1fr]">
      <h2 className="heading">{title}</h2>
      <ol className="space-y-7">
        {items.map((item) => (
          <li
            key={item.role + item.org}
            className="grid gap-x-8 gap-y-1 border-t border-line pt-5 first:border-0 first:pt-0 sm:grid-cols-[8.5rem_1fr]"
          >
            <span className="text-muted">{item.dateRange}</span>
            <div>
              <h3 className="text-[1.15rem] font-bold leading-snug">{item.role}</h3>
              <p className="text-muted">{item.org}</p>
              {item.description && <p className="mt-2 max-w-[60ch]">{item.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <PageHeader title="I never settled on one layer of the stack." />

      <div className="wrap mt-16 sm:mt-20 space-y-20">
        <section
          className={profile.meta.photo ? "grid gap-12 md:grid-cols-[1fr_20rem] items-start" : ""}
        >
          <div className="max-w-[60ch] space-y-5 text-[1.15rem]">
            <p>
              I started writing code at 15. After school I spent three years at Pharmaidea, working
              on data, web platforms and machine learning, then went independent in 2025.
            </p>
            <p>
              Today I mostly work where AI meets infrastructure. The model is one part of the
              system, and I like being responsible for the rest of it too: the backend that feeds
              it, the cluster it runs on, the alert that goes off when something breaks.
            </p>
            <p>
              I have a degree in mathematics and computer science, and I&apos;m doing a
              master&apos;s in AI. I also teach from time to time. The last course started with a
              review of code a team had written with AI, and became a course on how to structure it
              and keep using those tools well.
            </p>
            <p>
              Away from the screen I do theatre, draw, train, and read a lot, mostly classics and
              postmodern fiction. That explains DanteGPT.
            </p>
          </div>
          {profile.meta.photo && (
            <Image
              src={profile.meta.photo}
              alt="Portrait of Lorenzo Maiuri"
              width={640}
              height={800}
              className="w-full h-auto"
              priority
            />
          )}
        </section>

        <section className="grid gap-x-12 gap-y-7 md:grid-cols-[13rem_1fr]">
          <h2 className="heading">How I work</h2>
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-3">
            {profile.principles.map((p) => (
              <div key={p.title}>
                <dt className="text-[1.15rem] font-bold">{p.title}</dt>
                <dd className="mt-1.5">{p.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <History title="Experience" items={profile.timeline} />
        <History title="Education" items={profile.education} />

        <section
          id="credentials"
          className="grid gap-x-12 gap-y-7 md:grid-cols-[13rem_1fr] scroll-mt-8"
        >
          <h2 className="heading">Certificates</h2>
          <ul className="space-y-4">
            {profile.credentials.map((c) => (
              <li key={c.title} className="grid gap-x-8 sm:grid-cols-[8.5rem_1fr]">
                <span className="text-muted">{c.year}</span>
                <span>
                  <strong className="font-bold">{c.title}</strong>
                  <span className="text-muted">, {c.org}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
