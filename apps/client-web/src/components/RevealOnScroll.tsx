"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

/**
 * RevealOnScroll — wraps children in a framer-motion div that fades + slides
 * into place when the element scrolls into view. Used in every section.
 */
export function RevealOnScroll({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}): JSX.Element {
  // Cast the props object to bypass a known React 19 + framer-motion 11 type
  // collision: framer-motion narrows its `children` prop in a way that
  // conflicts with @types/react@19's experimental ReactNode tuple. We still
  // get runtime validation since `children` is typed as ReactNode above.
  const props = {
    className,
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay },
    variants,
    children,
  };

  // eslint-disable-next-line
  return (
    <motion.div {...(props as unknown as Parameters<typeof motion.div>[0])} />
  );
}
