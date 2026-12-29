import Link from "next/link";
import { getProjectBySlug } from "@/lib/data/projects";
import type { CitationEventData } from "@/lib/types/chat-protocol";

function hrefFor(citation: CitationEventData): string {
  const { kind, slug, anchor } = citation;
  const hash = anchor ? `#${anchor}` : "";
  switch (kind) {
    case "project":
    case "case-study":
      return getProjectBySlug(slug)?.hasCaseStudy ? `/work/${slug}${hash}` : `/work#${slug}`;
    case "certification":
      return "/about#credentials";
    case "stack":
      return "/about";
  }
}

export default function CitationLink({ citation }: { citation: CitationEventData }) {
  return (
    <Link href={hrefFor(citation)} className="link">
      {citation.label}
    </Link>
  );
}
