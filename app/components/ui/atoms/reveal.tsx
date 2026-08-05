"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

import { cn } from "@/app/lib/utils";

const easeOut = [0.23, 1, 0.32, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export default function Reveal({
  className,
  delay = 0,
  ...props
}: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: reduced ? 0.2 : 0.4,
        ease: easeOut,
        delay: delay / 1000,
      }}
      className={cn(className)}
      {...props}
    />
  );
}
