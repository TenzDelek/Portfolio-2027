"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { GithubLogoIcon, LinkSimpleIcon } from "@phosphor-icons/react";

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
  images:
  | [ProjectImage]
  | [ProjectImage, ProjectImage]
  | [ProjectImage, ProjectImage, ProjectImage];
};

const revealDelays = ["delay-60", "delay-120", "delay-180"] as const;

function getHeroAlign(
  index: number,
  layouts: ("icon" | "hero" | "full")[],
): "left" | "right" {
  const heroIndices = layouts.flatMap((layout, i) =>
    layout === "hero" ? [i] : [],
  );

  if (heroIndices.length <= 1) {
    return "left";
  }

  const heroPosition = heroIndices.indexOf(index);
  return heroPosition % 2 === 0 ? "right" : "left";
}

function ProjectImageCell({
  image,
  layout,
  delay,
  className,
  heroAlign,
}: {
  image: ProjectImage;
  layout: "icon" | "hero" | "full";
  delay: string;
  className?: string;
  heroAlign?: "left" | "right";
}) {
  if (layout === "icon") {
    return (
      <div
        className={cn(
          "reveal flex min-h-96 items-center justify-center rounded-xl bg-gray-300 ",
          delay,
          className,
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          sizes="(min-width: 768px) 160px, 128px"
          placeholder="blur"
          className="w-32 drop-shadow-lg md:w-40"
        />
      </div>
    );
  }

  if (layout === "hero") {
    return (
      <div
        className={cn(
          "reveal relative min-h-96 overflow-hidden rounded-xl bg-gray-300",
          delay,
          className,
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          sizes="(min-width: 1088px) 800px, (min-width: 768px) 80vw, 100vw"
          placeholder="blur"
          className={cn(
            "absolute top-14 h-auto w-[200%] max-w-none rounded-lg",
            heroAlign === "right" ? "right-10" : "left-10",
          )}
        />
      </div>
    );
  }

  return (
    <div className={cn("reveal rounded-xl bg-gray-300 p-4", delay, className)}>
      <Image
        src={image.src}
        alt={image.alt}
        sizes="(min-width: 1088px) 1000px, 100vw"
        placeholder="blur"
        className="h-auto w-full rounded-lg"
      />
    </div>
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

  return (
    <section className="flex flex-col gap-6">
      <div className="reveal flex flex-col gap-3">
        <div className="flex items-center gap-2 text-gray-900">
          <h2 className="text-[15px] font-normal">{title}</h2>
          {githubLink ? (
            <Link href={githubLink} target="_blank">
              <GithubLogoIcon size={22} />
            </Link>
          ) : null}
          {liveLink ? (
            <Link href={liveLink} target="_blank">
              <LinkSimpleIcon size={22} />
            </Link>
          ) : null}
        </div>
        <p className="max-w-3xl text-gray-1200">{description}</p>
      </div>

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
            heroAlign={
              layouts[index] === "hero"
                ? getHeroAlign(index, layouts)
                : undefined
            }
            delay={revealDelays[index]}
            className={hasWideImage && index === images.length - 1 ? "md:col-span-2" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
