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
 *
 * The `children` prop is typed as the broad React 19 `ReactNode` and passed
 * straight through to JSX. Framer-motion 11's `motion.div` types `children`
 * as a narrower union (excluding React 19's experimental tuple), so we cast
 * the prop at the call site to keep the runtime behaviour identical while
 * satisfying the type checker.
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
  // `MotionChildren` is the type framer-motion 11 expects for `children`.
  // It does not include React 19's experimental tuple type, but at runtime
  // every value we pass here is a plain React element / text / array.
  type MotionChildren = Parameters<typeof motion.div>[0]["children"];

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      variants={variants}
    >
      {children as unknown as MotionChildren}
    </motion.div>
  );
}
