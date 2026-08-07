import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon, MediumLogoIcon } from "@phosphor-icons/react/ssr";

import Pill from "@/app/components/ui/atoms/pill";
import { formatDate, getAllPosts, getPost } from "@/app/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Allow new posts in dev (and on-demand in prod) without restarting the server.
// Unknown slugs still 404 via getPost → notFound().
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — Tenzin Delek`,
    description: post.summary,
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/blog/${slug}.md`);

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <Link
        href="/"
        className="reveal mb-2 inline-block rounded-sm text-gray-900 transition-[color,transform] duration-150 ease-out outline-gray-1200 outline-offset-4 hover:text-gray-1200 focus-visible:outline-2 active:scale-[0.98]"
      >
        Home
      </Link>

      <header className="reveal delay-60 flex flex-col items-start gap-2">
        <h1 className="text-lg font-medium">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-3">
          <time
            dateTime={post.date}
            className="font-mono text-[13px] text-gray-900"
          >
            {formatDate(post.date)}
          </time>
          {post.mediumLink ? (
            <a
              href={post.mediumLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm font-mono text-[13px] text-gray-900 underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out outline-gray-1200 outline-offset-4 hover:text-gray-1200 hover:decoration-gray-800 focus-visible:outline-2"
            >
              <MediumLogoIcon size={15} aria-hidden /> Medium <ArrowUpRightIcon size={15} aria-hidden />
            </a>
          ) : null}
        </div>
        {post.tags.length > 0 ? (
          <div className="mt-1 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Pill key={tag}>{tag}</Pill>
            ))}
          </div>
        ) : null}
      </header>

      <article className="reveal delay-120 mt-10">
        <Content />
      </article>
    </main>
  );
}
