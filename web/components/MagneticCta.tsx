"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { type PointerEvent, type ReactNode } from "react";

type MagneticCtaProps = {
  href?: string;
  children: ReactNode;
  tone?: "signal" | "ink";
  as?: "a" | "button";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  showArrow?: boolean;
};

export function MagneticCta({
  href,
  children,
  tone = "signal",
  as = "a",
  type = "button",
  disabled = false,
  showArrow = true,
}: MagneticCtaProps) {
  const reducedMotion = useReducedMotion();
  const horizontalOffset = useMotionValue(0);
  const verticalOffset = useMotionValue(0);
  const smoothedHorizontalOffset = useSpring(horizontalOffset, {
    stiffness: 300,
    damping: 20,
  });
  const smoothedVerticalOffset = useSpring(verticalOffset, {
    stiffness: 300,
    damping: 20,
  });

  function handlePointerMove(pointerEvent: PointerEvent<
    HTMLAnchorElement | HTMLButtonElement
  >) {
    if (reducedMotion || pointerEvent.pointerType === "touch") {
      return;
    }

    const elementBounds = pointerEvent.currentTarget.getBoundingClientRect();
    const horizontalDistanceFromCenter =
      pointerEvent.clientX - (elementBounds.left + elementBounds.width / 2);
    const verticalDistanceFromCenter =
      pointerEvent.clientY - (elementBounds.top + elementBounds.height / 2);

    horizontalOffset.set(
      Math.max(
        -6,
        Math.min(
          6,
          (horizontalDistanceFromCenter / elementBounds.width) * 12,
        ),
      ),
    );
    verticalOffset.set(
      Math.max(-6, Math.min(6, (verticalDistanceFromCenter / elementBounds.height) * 12)),
    );
  }

  function handlePointerLeave() {
    horizontalOffset.set(0);
    verticalOffset.set(0);
  }

  const className = [
    "group inline-flex cursor-pointer items-center gap-3 rounded-full px-9 py-4 text-sm font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal disabled:cursor-wait disabled:opacity-60 sm:px-10 sm:py-5 sm:text-base",
    !reducedMotion && "transition-[box-shadow,opacity] duration-300",
    tone === "signal"
      ? "bg-signal text-ink shadow-[0_0_60px_-12px] shadow-signal/70 hover:shadow-[0_0_60px_-8px] hover:shadow-signal"
      : "bg-ink text-paper shadow-[0_0_60px_-12px] shadow-signal/25 hover:shadow-[0_0_60px_-8px] hover:shadow-signal/50",
  ].join(" ");
  const style = reducedMotion
    ? undefined
    : { x: smoothedHorizontalOffset, y: smoothedVerticalOffset };
  const sharedProps = {
    className,
    style,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
  };

  if (as === "button") {
    return (
      <motion.button {...sharedProps} type={type} disabled={disabled}>
        {children}
        {showArrow && (
          <span
            aria-hidden="true"
            className={
              reducedMotion
                ? ""
                : "transition-transform duration-300 group-hover:translate-x-1"
            }
          >
            →
          </span>
        )}
      </motion.button>
    );
  }

  return (
    <motion.a {...sharedProps} href={href}>
      {children}
      {showArrow && (
        <span
          aria-hidden="true"
          className={
            reducedMotion
              ? ""
              : "transition-transform duration-300 group-hover:translate-x-1"
          }
        >
          →
        </span>
      )}
    </motion.a>
  );
}
