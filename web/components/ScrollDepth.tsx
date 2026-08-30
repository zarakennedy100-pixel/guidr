"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

type ScrollDepthProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
};

export function ScrollDepth({
  children,
  className,
  distance = 18,
}: ScrollDepthProps) {
  const depthReference = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: depthReference,
    offset: ["start end", "end start"],
  });
  const verticalOffset = useTransform(
    scrollYProgress,
    [0, 1],
    [distance, -distance],
  );

  return (
    <motion.div
      ref={depthReference}
      className={className}
      style={reducedMotion ? undefined : { y: verticalOffset }}
    >
      {children}
    </motion.div>
  );
}
