"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { type PointerEvent } from "react";
import { BentoCard } from "@/components/BentoCard";
import { GradientArtwork } from "@/components/GradientArtwork";
import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";
import { WaitlistForm } from "@/components/WaitlistForm";

export function WaitlistSection() {
  const reducedMotion = useReducedMotion();
  const glowHorizontalPosition = useMotionValue(-300);
  const glowVerticalPosition = useMotionValue(-300);
  const smoothedGlowHorizontalPosition = useSpring(glowHorizontalPosition, {
    stiffness: 80,
    damping: 25,
  });
  const smoothedGlowVerticalPosition = useSpring(glowVerticalPosition, {
    stiffness: 80,
    damping: 25,
  });

  function handlePointerMove(pointerEvent: PointerEvent<HTMLElement>) {
    if (reducedMotion || pointerEvent.pointerType === "touch") {
      return;
    }

    const sectionBounds = pointerEvent.currentTarget.getBoundingClientRect();
    glowHorizontalPosition.set(pointerEvent.clientX - sectionBounds.left - 180);
    glowVerticalPosition.set(pointerEvent.clientY - sectionBounds.top - 180);
  }

  return (
    <section
      id="waitlist"
      data-surface="ink"
      onPointerMove={reducedMotion ? undefined : handlePointerMove}
      className="grain relative flex min-h-[100svh] scroll-mt-28 flex-col justify-center overflow-hidden bg-void px-6 pt-36 pb-16 text-paper sm:px-10 sm:py-40"
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute h-[360px] w-[360px] rounded-full opacity-15 blur-[70px]"
          style={{
            left: smoothedGlowHorizontalPosition,
            top: smoothedGlowVerticalPosition,
            background:
              "radial-gradient(circle, var(--signal), transparent 65%)",
          }}
        />
      )}
      <GradientArtwork className="z-0" variant="closing" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        <ScrollDepth>
          <Reveal>
            <h2 className="max-w-[16ch] text-[clamp(2.5rem,7vw,4.9rem)] leading-[1.2] font-normal tracking-[-0.02em] text-balance text-paper">
              <span className="line-mask">
                <span>See Guidr on your software.</span>
              </span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-[1.6] text-pretty text-paper/72 sm:mt-10 sm:text-xl">
              Tell us where your people get stuck. We’ll show you Guidr in the
              tools they already use.
            </p>
          </Reveal>
        </ScrollDepth>

        <ScrollDepth distance={12} className="mt-12 w-full max-w-[520px] sm:mt-16">
          <Reveal delayInMilliseconds={100}>
            <BentoCard className="p-5 text-left sm:p-8">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-signal uppercase">
                Waitlist access
              </p>
              <WaitlistForm />
            </BentoCard>
          </Reveal>
        </ScrollDepth>
      </div>
    </section>
  );
}
