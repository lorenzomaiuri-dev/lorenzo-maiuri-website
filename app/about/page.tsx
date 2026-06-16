import type { Metadata } from "next";
import AboutFooterCTA from "@/components/about/AboutFooterCTA";
import AboutHero from "@/components/about/AboutHero";
import CredentialsGrid from "@/components/about/CredentialsGrid";
import Manifesto from "@/components/about/Manifesto";
import Principles from "@/components/about/Principles";
import ScoresRow from "@/components/about/ScoresRow";
import Timeline from "@/components/about/Timeline";
import { JsonLd } from "@/components/seo/JsonLd";
import SectionLabel from "@/components/ui/SectionLabel";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI engineer and software consultant based in Italy. Engineer first, consultant by necessity.",
  alternates: { canonical: "https://lorenzomaiuri.dev/about" },
  openGraph: {
    title: "About — Lorenzo Maiuri",
    description:
      "Engineer first, consultant by necessity. Building production AI systems since 2022.",
    url: "https://lorenzomaiuri.dev/about",
    siteName: "Lorenzo Maiuri",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/og?title=About&subtitle=Engineer+first%2C+consultant+by+necessity",
        width: 1200,
        height: 630,
        alt: "About Lorenzo Maiuri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og?title=About&subtitle=Engineer+first%2C+consultant+by+necessity"],
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Lorenzo Maiuri",
    url: "https://lorenzomaiuri.dev",
    jobTitle: "AI Engineer & Software Consultant",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePageSchema} />
      <div className="font-mono text-[11px] text-teal uppercase tracking-[0.1em] mb-4 flex items-center gap-2">
        <span className="w-[18px] h-px bg-teal shrink-0" />/ about
      </div>

      <AboutHero />
      <Manifesto />

      <SectionLabel num="01" title="Journey" sub="from classroom to production" />
      <Timeline />

      <SectionLabel num="02" title="How I work" sub="principles, not buzzwords" />
      <Principles />

      <SectionLabel num="03" title="Education & credentials" sub="formal and verifiable" />
      <ScoresRow />
      <CredentialsGrid />

      <AboutFooterCTA />
    </>
  );
}
