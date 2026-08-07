import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/app/lib/utils";

type TextLinkProps = ComponentProps<typeof Link>;

export default function TextLink({ href, className, ...props }: TextLinkProps) {
  const isExternal = typeof href === "string" && /^https?:/.test(href);

  return (
    <Link
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : null)}
      className={cn(
        "rounded-sm underline decoration-gray-800 decoration-1 underline-offset-[3px]",
        "transition-[text-decoration-color] duration-150 ease-out hover:decoration-gray-1200",
        "outline-gray-1200 outline-offset-2 focus-visible:outline-2",
        className,
      )}
      {...props}
    />
  );
}
