import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import ContactModal from "@/components/layout/ContactModal";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactModalProvider } from "@/lib/context/contact-modal-context";
import { DESCRIPTION, pageMetadata, ROLE, SITE_NAME, SITE_URL } from "@/lib/site";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  ...pageMetadata({ path: "", description: DESCRIPTION }),
  metadataBase: new URL(SITE_URL),
  keywords: [
    "AI engineer",
    "platform engineer",
    "backend engineer",
    "DevOps",
    "Kubernetes",
    "LLM",
    "RAG",
    "Italy",
    "freelance",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lorenzo Maiuri",
  url: "https://lorenzomaiuri.dev",
  jobTitle: ROLE,
  description: DESCRIPTION,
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
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "Platform engineering",
    "DevOps",
    "Kubernetes",
    "Terraform",
    "AWS",
    "Google Cloud",
    "Python",
    "TypeScript",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://lorenzomaiuri.dev",
  name: "Lorenzo Maiuri",
  description: DESCRIPTION,
  author: { "@type": "Person", name: "Lorenzo Maiuri" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={schibsted.variable} suppressHydrationWarning>
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: intentional — sets the theme before paint
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(!t&&matchMedia('(prefers-color-scheme: dark)').matches)t='dark';if(t==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();`,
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
          <Nav />
          <main>{children}</main>
          <Footer />
        </ContactModalProvider>
        <JsonLd data={[personSchema, websiteSchema]} />
      </body>
    </html>
  );
}
