import { projects } from "@/lib/data/projects";
import { ROLE, SITE_NAME } from "@/lib/site";

type SocialImage = { title: string; subtitle: string };

/** Text of the social images, drawn at build time by app/og/[name]/route.tsx */
export const socialImages: Record<string, SocialImage> = {
  home: { title: SITE_NAME, subtitle: ROLE },
  work: { title: "Work", subtitle: "Platforms, backends, AI systems and open models" },
  about: { title: "About Lorenzo", subtitle: ROLE },
  chat: { title: "LorenzoBot", subtitle: "Ask about my work" },
  terminal: { title: "Terminal", subtitle: "The same site, from the command line" },
  ...Object.fromEntries(
    projects
      .filter((p) => p.hasCaseStudy)
      .map((p) => [p.slug, { title: p.title, subtitle: "Case study" }]),
  ),
};
