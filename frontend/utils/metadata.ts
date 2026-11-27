import type { Metadata } from "next";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = `${title} | BITPeSports`;
  const image = {
    url: "/resources/about/esports-arena.webp",
    width: 1200,
    height: 800,
    alt: "A player competing at a gaming station in an esports arena",
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "BITPeSports",
      title: socialTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
  };
}