"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BentoCard } from "@/components/BentoCard";
import { ScrollDepth } from "@/components/ScrollDepth";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const voiceWaveformHeights = [12, 24, 17, 32, 20, 28, 14, 22];

export function WhatGuidrIsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      data-surface="ink"
      className="bg-void px-6 py-24 text-paper sm:px-10 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <ScrollDepth>
          <Reveal>
            <SectionEyebrow label="What Guidr is" tone="onInk" />
          </Reveal>
        </ScrollDepth>

        <BentoCard className="mt-12 grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <ScrollDepth className="min-w-0 p-7 sm:p-10 lg:p-14">
            <Reveal delayInMilliseconds={100}>
              <h2 className="max-w-2xl text-[clamp(2rem,3.4vw,3rem)] leading-[1.2] font-normal tracking-[-0.02em] text-balance text-paper">
                So we built the colleague who shows you how.
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-[1.6] text-pretty text-paper/72 sm:text-xl">
                Guidr knows your stack and your workflows. It answers out loud,
                one step at a time, while the employee does the real task. Never
                impatient. Always there.
              </p>
            </Reveal>
          </ScrollDepth>
          <ScrollDepth
            distance={12}
            className="relative min-w-0 border-t border-mist/15 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-14"
          >
            <Reveal delayInMilliseconds={120}>
              <div className="flex items-center justify-between border-b border-mist/15 pb-5">
                <span className="font-mono text-[0.7rem] tracking-[0.18em] text-paper/60 uppercase">
                  Spoken ask
                </span>
                <div className="flex h-8 items-end gap-1" aria-hidden="true">
                  {voiceWaveformHeights.map(
                    (voiceWaveformHeight, voiceWaveformIndex) => (
                      <motion.span
                        key={voiceWaveformIndex}
                        className="block w-1 rounded-full bg-signal"
                        style={{ height: `${voiceWaveformHeight}px` }}
                        animate={
                          reducedMotion
                            ? undefined
                            : { scaleY: [0.55, 1, 0.7, 0.9, 0.55] }
                        }
                        transition={{
                          duration: 2.2,
                          delay: voiceWaveformIndex * 0.08,
                          ease: "easeInOut",
                          repeat: Infinity,
                        }}
                      />
                    ),
                  )}
                </div>
              </div>
              <blockquote className="mt-10 text-[clamp(1.65rem,3.2vw,3rem)] leading-[1.2] font-normal tracking-[-0.02em] text-pretty text-paper">
                “I’ve just been put on Workfront. How do I set up a job code?”
              </blockquote>
            </Reveal>
            <span
              aria-hidden="true"
              className="absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-signal/10 blur-[80px]"
            />
          </ScrollDepth>
        </BentoCard>
      </div>
    </section>
  );
}
