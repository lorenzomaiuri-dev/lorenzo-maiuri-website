import type { Metadata } from "next";

export const SITE_URL = "https://lorenzomaiuri.dev";
export const SITE_NAME = "Lorenzo Maiuri";
export const ROLE = "AI & Platform Engineer";
export const TAGLINE = "I build AI products and the platforms they run on.";
export const DESCRIPTION =
  "AI & Platform Engineer based in Italy. I build backends, cloud infrastructure and AI systems.";

type PageMeta = {
  path: string;
  /** Omit on the home page */
  title?: string;
  description: string;
  /** Text of the social image */
  image?: { title: string; subtitle: string };
  type?: "website" | "article";
};

export function pageMetadata({
  path,
  title,
  description,
  image = { title: SITE_NAME, subtitle: ROLE },
  type = "website",
}: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME}, ${ROLE}`;
  const og = `/og?${new URLSearchParams(image)}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [{ url: og, width: 1200, height: 630, alt: `${image.title}. ${image.subtitle}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [og] },
  };
}
