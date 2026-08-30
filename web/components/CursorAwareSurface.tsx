"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { type PointerEvent, type ReactNode } from "react";

type CursorAwareSurfaceProps = {
  children: ReactNode;
  className?: string;
};

export function CursorAwareSurface({
  children,
  className,
}: CursorAwareSurfaceProps) {
  const reducedMotion = useReducedMotion();
  const horizontalGlowPosition = useMotionValue(-140);
  const verticalGlowPosition = useMotionValue(-140);
  const glowOpacity = useMotionValue(0);
  const smoothedHorizontalGlowPosition = useSpring(horizontalGlowPosition, {
    stiffness: 220,
    damping: 28,
  });
  const smoothedVerticalGlowPosition = useSpring(verticalGlowPosition, {
    stiffness: 220,
    damping: 28,
  });
  const smoothedGlowOpacity = useSpring(glowOpacity, {
    stiffness: 260,
    damping: 30,
  });

  function handlePointerMove(pointerEvent: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || pointerEvent.pointerType === "touch") {
      return;
    }

    const surfaceBounds = pointerEvent.currentTarget.getBoundingClientRect();
    horizontalGlowPosition.set(
      pointerEvent.clientX - surfaceBounds.left - 140,
    );
    verticalGlowPosition.set(pointerEvent.clientY - surfaceBounds.top - 140);
    glowOpacity.set(0.1);
  }

  function handlePointerLeave() {
    glowOpacity.set(0);
  }

  return (
    <div
      className={["relative overflow-hidden", className].filter(Boolean).join(" ")}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute z-0 h-[280px] w-[280px] rounded-full bg-signal blur-[70px]"
          style={{
            left: smoothedHorizontalGlowPosition,
            top: smoothedVerticalGlowPosition,
            opacity: smoothedGlowOpacity,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
