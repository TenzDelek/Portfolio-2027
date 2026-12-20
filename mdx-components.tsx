import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { cn } from "@/app/lib/utils";

const components = {
  h1: ({ children }) => (
    <h1 className="mt-12 mb-3 text-lg font-medium text-gray-1200">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-12 mb-3 text-[15px] font-medium text-gray-1200">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-2 text-[15px] font-medium text-gray-1100">
      {children}
    </h3>
  ),

  p: ({ children }) => (
    <p className="my-4 text-gray-1200 has-[>img+img]:my-6 has-[>img+img]:grid has-[>img+img]:grid-cols-2 has-[>img+img]:gap-3 has-[>img+img]:[&>img]:my-0 has-[>img+img]:[&>img]:aspect-4/3 has-[>img+img]:[&>img]:object-cover">
      {children}
    </p>
  ),
  a: ({ href, children }) => (
    <Link
      href={href ?? "#"}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="rounded-sm underline decoration-gray-800 underline-offset-4 transition-colors duration-150 ease-out outline-gray-1200 outline-offset-4 hover:decoration-gray-1200 focus-visible:outline-2"
    >
      {children}
    </Link>
  ),
  ul: ({ children }) => (
    <ul className="my-4 list-disc space-y-2 pl-5 marker:text-gray-800">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-2 pl-5 marker:text-gray-900">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="leading-[1.65]">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-gray-600 pl-4 text-gray-1100 italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-0 border-t border-gray-600" />,
  code: ({ children }) => (
    <code className="rounded bg-gray-300 px-1.5 py-0.5 font-mono text-[0.85em] text-gray-1200">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-xl bg-gray-300 p-4 font-mono text-[13px] leading-relaxed [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  strong: ({ children }) => (
    <strong className="font-medium text-gray-1200">{children}</strong>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-gray-600">
      <table className="w-full border-collapse text-[14px] leading-snug">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-gray-300 text-gray-1100">{children}</thead>
  ),
  tbody: ({ children }) => (
    <tbody className="[&>tr:not(:last-child)]:border-b [&>tr:not(:last-child)]:border-gray-600 [&>tr:last-child]:bg-gray-alpha-100">
      {children}
    </tbody>
  ),
  tr: ({ children }) => <tr>{children}</tr>,
  // MDX turns GFM column alignment (`---:`) into `style={{ textAlign }}`.
  th: ({ children, style }) => (
    <th
      className={cn(
        "px-4 py-2.5 text-left text-[13px] font-medium whitespace-nowrap",
        style?.textAlign === "right" && "text-right",
        style?.textAlign === "center" && "text-center",
      )}
    >
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td
      className={cn(
        "px-4 py-2.5 align-top text-gray-1200",
        style?.textAlign === "right" &&
          "text-right font-mono text-[13px] tabular-nums",
        style?.textAlign === "center" && "text-center",
      )}
    >
      {children}
    </td>
  ),
  img: (props) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={props.alt ?? ""}
      className="mx-auto my-6 block w-full rounded-sm"
    />
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
