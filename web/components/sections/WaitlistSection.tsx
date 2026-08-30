"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { type PointerEvent } from "react";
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
      className="grain relative flex min-h-[100svh] scroll-mt-28 flex-col justify-center overflow-hidden bg-ink px-6 pt-36 pb-16 text-paper sm:px-10 sm:py-40"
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
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:items-center lg:gap-24">
        <ScrollDepth>
          <Reveal>
            <h2 className="max-w-[16ch] text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-balance text-paper">
              <span className="line-mask">
                <span>See Guidr on your software.</span>
              </span>
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-[1.6] text-pretty text-mist/70 sm:mt-10 sm:text-xl">
              Tell us where your people get stuck. We’ll show you Guidr in the
              tools they already use.
            </p>
          </Reveal>
        </ScrollDepth>

        <ScrollDepth distance={12}>
          <Reveal
            delayInMilliseconds={100}
            className="rounded-3xl border border-signal/35 bg-signal/5 p-5 sm:p-10"
          >
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-signal uppercase">
              Waitlist access
            </p>
            <WaitlistForm />
          </Reveal>
        </ScrollDepth>
      </div>

    </section>
  );
}
