import type { Metadata } from "next";
import FooterCTA from "@/components/home/FooterCTA";
import Hero from "@/components/home/Hero";
import LorenzoBotPreview from "@/components/home/LorenzoBotPreview";
import StackSection from "@/components/home/StackSection";
import TerminalPreview from "@/components/home/TerminalPreview";
import WorkSection from "@/components/home/WorkSection";

export const metadata: Metadata = {
  description:
    "AI engineer and software consultant based in Italy. Production-grade AI systems for startups and B2B companies across Europe.",
  alternates: { canonical: "https://lorenzomaiuri.dev" },
  openGraph: {
    title: "Lorenzo Maiuri — AI Engineer & Software Consultant",
    description: "I build AI systems that ship.",
    url: "https://lorenzomaiuri.dev",
    siteName: "Lorenzo Maiuri",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og?title=Lorenzo+Maiuri&subtitle=AI+Engineer+%26+Software+Consultant",
        width: 1200,
        height: 630,
        alt: "Lorenzo Maiuri — AI Engineer & Software Consultant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og?title=Lorenzo+Maiuri&subtitle=AI+Engineer+%26+Software+Consultant"],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <WorkSection />
      <LorenzoBotPreview />
      <TerminalPreview />
      <StackSection />
      <FooterCTA />
    </>
  );
}
