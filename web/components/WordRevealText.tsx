"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

type WordRevealTextProps = {
  children: string;
  className?: string;
};

function AnimatedWord({
  word,
  wordIndex,
  wordCount,
  scrollProgress,
}: {
  word: string;
  wordIndex: number;
  wordCount: number;
  scrollProgress: MotionValue<number>;
}) {
  const firstWordProgress = wordIndex / Math.max(wordCount, 1);
  const lastWordProgress = (wordIndex + 1) / Math.max(wordCount, 1);
  const wordOpacity = useTransform(
    scrollProgress,
    [firstWordProgress, lastWordProgress],
    [0.18, 1],
  );

  return (
    <motion.span className="inline-block" style={{ opacity: wordOpacity }}>
      {word}
    </motion.span>
  );
}

function AnimatedWordRevealText({
  children,
  className,
}: WordRevealTextProps) {
  const textReference = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: textReference,
    offset: ["start 0.85", "start 0.25"],
  });
  const words = children.trim().split(/\s+/);

  return (
    <p ref={textReference} className={className}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`}>
          <AnimatedWord
            word={word}
            wordIndex={wordIndex}
            wordCount={words.length}
            scrollProgress={scrollYProgress}
          />
          {wordIndex < words.length - 1 && (
            <span className="whitespace-pre">{" "}</span>
          )}
        </span>
      ))}
    </p>
  );
}

export function WordRevealText({ children, className }: WordRevealTextProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <p className={className}>{children}</p>;
  }

  return (
    <AnimatedWordRevealText className={className}>
      {children}
    </AnimatedWordRevealText>
  );
}
