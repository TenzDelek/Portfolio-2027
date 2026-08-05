import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { GithubLogoIcon, LinkSimpleIcon } from "@phosphor-icons/react/ssr";

import Reveal from "@/app/components/ui/atoms/reveal";
import { cn } from "@/app/lib/utils";

export type ProjectImage = {
  src: StaticImageData;
  alt: string;
  layout?: "icon" | "hero" | "full";
};

type ProjectShellProps = {
  title: string;
  description: string;
  githubLink?: string;
  liveLink?: string;
  aboveFold?: boolean;
  images:
  | [ProjectImage]
  | [ProjectImage, ProjectImage]
  | [ProjectImage, ProjectImage, ProjectImage];
};

const revealDelays = [60, 120, 180] as const;
const revealDelayClasses = ["delay-60", "delay-120", "delay-180"] as const;

const linkClass =
  "rounded-sm text-gray-900 transition-[color,transform] duration-150 ease-out outline-offset-4 outline-gray-1200 hover:text-gray-1200 focus-visible:outline-2 active:scale-95";

function ProjectImageCell({
  image,
  layout,
  delay,
  delayClass,
  className,
  eager,
}: {
  image: ProjectImage;
  layout: "icon" | "hero" | "full";
  delay: number;
  delayClass: string;
  className?: string;
  eager: boolean;
}) {
  const loading = eager ? "eager" : undefined;

  if (layout === "icon") {
    const cell = (
      <Image
        src={image.src}
        alt={image.alt}
        sizes="(min-width: 768px) 160px, 128px"
        placeholder="blur"
        loading={loading}
        className="w-32 drop-shadow-lg md:w-40"
      />
    );

    const cellClass = cn(
      "flex min-h-96 items-center justify-center rounded-xl bg-gray-300",
      className,
    );

    return eager ? (
      <div className={cn("reveal", delayClass, cellClass)}>{cell}</div>
    ) : (
      <Reveal delay={delay} className={cellClass}>
        {cell}
      </Reveal>
    );
  }

  if (layout === "hero") {
    const cell = (
      <Image
        src={image.src}
        alt={image.alt}
        sizes="(min-width: 768px) 608px, calc(200vw - 96px)"
        placeholder="blur"
        loading={loading}
        className="absolute top-14 left-10 h-auto w-[200%] max-w-none rounded-lg"
      />
    );

    const cellClass = cn(
      "relative min-h-96 overflow-hidden rounded-xl bg-gray-300",
      className,
    );

    return eager ? (
      <div className={cn("reveal", delayClass, cellClass)}>{cell}</div>
    ) : (
      <Reveal delay={delay} className={cellClass}>
        {cell}
      </Reveal>
    );
  }

  const cell = (
    <Image
      src={image.src}
      alt={image.alt}
      // Full-bleed inside the 624px content column, less the cell's 16px padding.
      sizes="(min-width: 672px) 592px, calc(100vw - 80px)"
      placeholder="blur"
      loading={loading}
      className="h-auto w-full rounded-lg"
    />
  );

  const cellClass = cn("rounded-xl bg-gray-300 p-4", className);

  return eager ? (
    <div className={cn("reveal", delayClass, cellClass)}>{cell}</div>
  ) : (
    <Reveal delay={delay} className={cellClass}>
      {cell}
    </Reveal>
  );
}

function getImageLayouts(
  count: 1 | 2 | 3,
): ("icon" | "hero" | "full")[] {
  switch (count) {
    case 1:
      return ["full"];
    case 2:
      return ["icon", "hero"];
    case 3:
      return ["icon", "hero", "full"];
  }
}

export default function ProjectShell({
  title,
  description,
  githubLink,
  liveLink,
  aboveFold = false,
  images,
}: ProjectShellProps) {
  const defaultLayouts = getImageLayouts(images.length as 1 | 2 | 3);
  const layouts = images.map(
    (image, index) => image.layout ?? defaultLayouts[index],
  );
  const allFull = layouts.every((layout) => layout === "full");
  const useTwoColumnGrid = images.length > 1 && !allFull;
  const hasWideImage =
    !allFull && (images.length === 1 || images.length === 3);

  const header = (
    <>
      <div className="flex items-center gap-2 text-gray-900">
        <h2 className="text-[15px] font-normal">{title}</h2>
        {githubLink ? (
          <Link
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} source on GitHub`}
            className={linkClass}
          >
            <GithubLogoIcon size={22} aria-hidden />
          </Link>
        ) : null}
        {liveLink ? (
          <Link
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${title}`}
            className={linkClass}
          >
            <LinkSimpleIcon size={22} aria-hidden />
          </Link>
        ) : null}
      </div>
      <p className="max-w-3xl text-gray-1200">{description}</p>
    </>
  );

  return (
    <section className="flex flex-col gap-6">
      {aboveFold ? (
        <div className="reveal flex flex-col gap-3">{header}</div>
      ) : (
        <Reveal className="flex flex-col gap-3">{header}</Reveal>
      )}

      <div
        className={cn(
          "gap-4",
          useTwoColumnGrid
            ? "grid grid-cols-1 md:grid-cols-2"
            : "flex flex-col",
        )}
      >
        {images.map((image, index) => (
          <ProjectImageCell
            key={image.alt}
            image={image}
            layout={layouts[index]}
            delay={revealDelays[index]}
            delayClass={revealDelayClasses[index]}
            eager={aboveFold}
            className={hasWideImage && index === images.length - 1 ? "md:col-span-2" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
