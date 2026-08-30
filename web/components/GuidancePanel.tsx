"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type GuidancePanelProps = {
  stepNumber: string;
  className?: string;
};

const skeletonRowWidths = ["w-4/5", "w-3/5", "w-2/3"];

export function GuidancePanel({
  stepNumber,
  className,
}: GuidancePanelProps) {
  const panelReference = useRef<HTMLDivElement>(null);
  const panelIsInView = useInView(panelReference, {
    once: false,
    amount: 0.5,
  });
  const reducedMotion = useReducedMotion();
  const stepIndex = Number(stepNumber) - 1;

  return (
    <div
      ref={panelReference}
      data-guidance-panel="true"
      data-revealed={panelIsInView ? "true" : "false"}
      className={[
        "grain relative overflow-hidden rounded-3xl border border-mist/15 bg-ink shadow-[0_24px_80px_-32px] shadow-ink/40",
        className ?? "min-h-64 p-5 sm:min-h-72 sm:p-7",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between border-b border-mist/15 pb-3 lg:pb-4">
        <span className="h-2.5 w-20 rounded-full bg-paper/80" />
        <span className="h-2.5 w-8 rounded-full bg-mist/25" />
      </div>

      <div className="relative mt-5 space-y-4 lg:mt-7 lg:space-y-5">
        {stepIndex === 0 && (
          <div className="flex flex-wrap gap-1.5 lg:gap-2">
            {[0, 1, 2].map((chipIndex) => (
              <motion.span
                key={chipIndex}
                aria-hidden="true"
                className="h-8 rounded-full border border-mist/15 bg-paper/[0.06]"
                style={{ width: `${3.5 + chipIndex * 1.25}rem` }}
                initial={reducedMotion ? false : { opacity: 0, width: 0 }}
                animate={
                  reducedMotion || !panelIsInView
                    ? undefined
                    : { opacity: 1, width: `${3.5 + chipIndex * 1.25}rem` }
                }
                transition={{
                  delay: chipIndex * 0.14,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            ))}
          </div>
        )}

        <div className="space-y-4 lg:space-y-5">
          {skeletonRowWidths.map((skeletonRowWidth, skeletonRowIndex) => (
            <div key={skeletonRowIndex} className="space-y-1.5 lg:space-y-2">
              <span
                aria-hidden="true"
                className={`block h-2 rounded-full bg-mist/20 ${skeletonRowWidth}`}
              />
              <span
                aria-hidden="true"
                className={`hairline-draw block h-1.5 rounded-full ${
                    stepIndex === 1 ? "bg-signal/45" : "bg-mist/25"
                }`}
              />
            </div>
          ))}
        </div>

        {stepIndex === 2 && (
          <motion.span
            aria-hidden="true"
            className="absolute left-1/3 top-1/2 block h-5 w-5 rounded-full border border-signal bg-signal"
            animate={
              reducedMotion || !panelIsInView
                ? undefined
                : { x: [0, 100, 0], y: [0, 44, 0] }
            }
            transition={{
              duration: 3.4,
              ease: [0.16, 1, 0.3, 1],
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            <span className="pulse-ring absolute -inset-1 rounded-full border border-signal" />
          </motion.span>
        )}
      </div>
    </div>
  );
}
