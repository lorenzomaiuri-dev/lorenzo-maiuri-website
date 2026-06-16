import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import ContactModal from "@/components/layout/ContactModal";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactModalProvider } from "@/lib/context/contact-modal-context";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lorenzomaiuri.dev"),
  title: {
    default: "Lorenzo Maiuri — AI Engineer & Software Consultant",
    template: "%s · Lorenzo Maiuri",
  },
  description:
    "AI engineer and software consultant. I build production-grade AI systems for startups and B2B companies across Europe.",
  keywords: [
    "AI engineer",
    "LLM consultant",
    "RAG",
    "multi-agent",
    "production AI systems",
    "Italy",
    "freelance",
  ],
  authors: [{ name: "Lorenzo Maiuri", url: "https://lorenzomaiuri.dev" }],
  creator: "Lorenzo Maiuri",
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
    title: "Lorenzo Maiuri — AI Engineer & Software Consultant",
    description: "I build AI systems that ship.",
    images: ["/og?title=Lorenzo+Maiuri&subtitle=AI+Engineer+%26+Software+Consultant"],
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lorenzo Maiuri",
  url: "https://lorenzomaiuri.dev",
  image:
    "https://lorenzomaiuri.dev/og?title=Lorenzo+Maiuri&subtitle=AI+Engineer+%26+Software+Consultant",
  jobTitle: "AI Engineer & Software Consultant",
  description:
    "Independent AI engineer building production-grade systems for startups and B2B companies across Europe.",
  email: "mailto:maiurilorenzo@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Lombardy",
    addressCountry: "IT",
  },
  sameAs: [
    "https://www.linkedin.com/in/maiurilorenzo/",
    "https://github.com/lorenzomaiuri-dev",
    "https://huggingface.co/maiurilorenzo",
    "https://www.kaggle.com/lorenzomaiuri",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "Multi-agent systems",
    "Retrieval-Augmented Generation",
    "Python",
    "TypeScript",
    "Cloud architecture",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://lorenzomaiuri.dev",
  name: "Lorenzo Maiuri",
  description: "AI Engineer & Software Consultant — building production-grade AI systems",
  author: { "@type": "Person", name: "Lorenzo Maiuri" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional — theme detection script prevents flash
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.setAttribute('data-theme','light');}catch(e){}})();`,
          }}
        />
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="42c9798b-e169-491e-947f-fbf026f4df01"
        />
      </head>
      <body>
        <ContactModalProvider>
          <ContactModal />
          <div className="mx-auto max-w-[860px] px-4 sm:px-6 lg:px-0 pb-16">
            <Nav />
            <main>{children}</main>
            <Footer />
          </div>
        </ContactModalProvider>
        <JsonLd data={[personSchema, websiteSchema]} />
      </body>
    </html>
  );
}
