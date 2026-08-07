import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  FigmaLogoIcon,
  GithubLogoIcon,
  LinkSimpleIcon,
} from "@phosphor-icons/react/ssr";

import Reveal from "@/app/components/ui/atoms/reveal";
import { cn } from "@/app/lib/utils";

export type ProjectMedia =
  | {
    kind?: "image";
    src: StaticImageData;
    alt: string;
    layout?: "icon" | "hero" | "full";
  }
  | {
    kind: "video";
    src: string;
    alt: string;
    layout?: "icon" | "hero" | "full";
  };

/** @deprecated Use ProjectMedia */
export type ProjectImage = Extract<ProjectMedia, { kind?: "image" }>;

type ProjectShellProps = {
  title: string;
  description: string;
  githubLink?: string;
  liveLink?: string;
  figmaLink?: string;
  aboveFold?: boolean;
  images:
  | [ProjectMedia]
  | [ProjectMedia, ProjectMedia]
  | [ProjectMedia, ProjectMedia, ProjectMedia]
  | [ProjectMedia, ProjectMedia, ProjectMedia, ProjectMedia];
};

const revealDelays = [60, 120, 180, 240] as const;
const revealDelayClasses = [
  "delay-60",
  "delay-120",
  "delay-180",
  "delay-240",
] as const;

const linkClass =
  "rounded-sm text-gray-900 transition-[color,transform] duration-150 ease-out outline-offset-4 outline-gray-1200 hover:text-gray-1200 focus-visible:outline-2 active:scale-95";

function ProjectMediaContent({
  media,
  layout,
  loading,
}: {
  media: ProjectMedia;
  layout: "icon" | "hero" | "full";
  loading?: "eager" | "lazy";
}) {
  if (media.kind === "video") {
    const videoClass =
      layout === "icon"
        ? "w-32 md:w-40"
        : layout === "hero"
          ? "absolute top-14 left-10 h-auto w-[200%] max-w-none rounded-lg"
          : "h-auto w-full rounded-lg";

    return (
      <video
        src={media.src}
        autoPlay
        loop
        muted
        playsInline
        aria-label={media.alt}
        className={videoClass}
      />
    );
  }

  if (layout === "icon") {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        sizes="(min-width: 768px) 160px, 128px"
        placeholder="blur"
        loading={loading}
        className="w-32 drop-shadow-xs md:w-40"
      />
    );
  }

  if (layout === "hero") {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        sizes="(min-width: 768px) 608px, calc(200vw - 96px)"
        placeholder="blur"
        loading={loading}
        className="absolute top-14 left-10 h-auto w-[200%] max-w-none rounded-lg"
      />
    );
  }

  return (
    <Image
      src={media.src}
      alt={media.alt}
      sizes="(min-width: 672px) 592px, calc(100vw - 80px)"
      placeholder="blur"
      loading={loading}
      className="h-auto w-full rounded-lg"
    />
  );
}

function ProjectMediaCell({
  media,
  layout,
  delay,
  delayClass,
  className,
  eager,
}: {
  media: ProjectMedia;
  layout: "icon" | "hero" | "full";
  delay: number;
  delayClass: string;
  className?: string;
  eager: boolean;
}) {
  const loading = eager ? "eager" : undefined;
  const cell = (
    <ProjectMediaContent media={media} layout={layout} loading={loading} />
  );

  const cellClass =
    layout === "icon"
      ? cn(
        "flex min-h-96 items-center justify-center rounded-xl bg-gray-300",
        className,
      )
      : layout === "hero"
        ? cn(
          "relative min-h-96 overflow-hidden rounded-xl bg-gray-300",
          className,
        )
        : cn("rounded-xl bg-gray-300 p-1 sm:p-3", className);

  return eager ? (
    <div className={cn("reveal", delayClass, cellClass)}>{cell}</div>
  ) : (
    <Reveal delay={delay} className={cellClass}>
      {cell}
    </Reveal>
  );
}

function getImageLayouts(
  count: 1 | 2 | 3 | 4,
): ("icon" | "hero" | "full")[] {
  switch (count) {
    case 1:
      return ["full"];
    case 2:
      return ["icon", "hero"];
    case 3:
      return ["icon", "hero", "full"];
    case 4:
      return ["full", "full", "full", "full"];
  }
}

export default function ProjectShell({
  title,
  description,
  githubLink,
  liveLink,
  figmaLink,
  aboveFold = false,
  images,
}: ProjectShellProps) {
  const defaultLayouts = getImageLayouts(images.length as 1 | 2 | 3 | 4);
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
        {figmaLink ? (
          <Link
            href={figmaLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} design in Figma`}
            className={linkClass}
          >
            <FigmaLogoIcon size={22} aria-hidden />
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
        {images.map((media, index) => (
          <ProjectMediaCell
            key={media.alt}
            media={media}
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
