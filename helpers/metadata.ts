import type { Metadata } from "next";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_HOST || "https://tetpic-studio.ru");

const cover = {
  url: new URL("/images/tetpic-studio-share.jpg?v=3", siteUrl),
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Тет и Пик образуют логотип TETPIC Studio на бумажной обложке",
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, siteUrl);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "TETPIC Studio",
      locale: "ru_RU",
      url,
      title,
      description,
      images: [cover],
    },
    twitter: { card: "summary_large_image", title, description, images: [cover] },
  };
}
