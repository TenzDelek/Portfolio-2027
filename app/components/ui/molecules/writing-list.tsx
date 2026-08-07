import Link from "next/link";

import Reveal from "@/app/components/ui/atoms/reveal";
import { formatDate, getAllPosts } from "@/app/lib/posts";

const revealDelays = [60, 120, 180, 240] as const;

export default function WritingList() {
  const posts = getAllPosts();
  if (posts.length === 0) return null;

  return (
    <section className="flex flex-col gap-3">
      <Reveal className="flex flex-col gap-3">
        <h2 className="text-[15px] font-normal text-gray-900">Writing</h2>
      </Reveal>

      <ul className="flex flex-col gap-6">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <Reveal delay={revealDelays[Math.min(index, revealDelays.length - 1)]}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block rounded-sm outline-gray-1200 outline-offset-4 focus-visible:outline-2"
              >
                <h3 className="text-[15px] font-normal text-gray-1200 underline decoration-transparent underline-offset-4 transition-colors duration-150 ease-out group-hover:decoration-gray-800">
                  {post.title}
                </h3>
                <p className="mt-1 max-w-3xl text-gray-1100">{post.summary}</p>
                <time
                  dateTime={post.date}
                  className="mt-2 block font-mono text-[13px] text-gray-900"
                >
                  {formatDate(post.date)}
                </time>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
