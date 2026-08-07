import fs from "node:fs/promises";
import path from "node:path";

import { getAllPosts, getPost } from "@/app/lib/posts";

const OG_DIR = path.join(process.cwd(), "content", "blog", "og");
const FALLBACK = path.join(process.cwd(), "app", "opengraph-image.jpg");

export const contentType = "image/jpeg";
export const size = { width: 1100, height: 578 };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const { slug } = await params;
  const post = getPost(slug);

  return [
    {
      id: "cover",
      alt: post ? `${post.title} — ${post.summary}` : "Tenzin Delek",
      contentType,
      size,
    },
  ];
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const source = post ? path.join(OG_DIR, `${post.slug}.jpg`) : FALLBACK;

  const image = await fs.readFile(source).catch(() =>
    fs.readFile(FALLBACK),
  );

  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
