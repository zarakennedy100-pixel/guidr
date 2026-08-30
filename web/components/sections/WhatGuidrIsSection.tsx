"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ScrollDepth } from "@/components/ScrollDepth";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const voiceWaveformHeights = [12, 24, 17, 32, 20, 28, 14, 22];

export function WhatGuidrIsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-paper px-6 py-24 sm:px-10 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16">
        <ScrollDepth>
          <Reveal>
            <SectionEyebrow label="What Guidr is" />
            <h2 className="mt-8 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-ink">
              So we built the colleague who shows you how.
            </h2>
            <p className="mt-10 max-w-xl text-lg leading-[1.65] text-pretty text-slate sm:text-xl">
              Guidr knows your stack and your workflows. It answers out loud,
              one step at a time, while the employee does the real task. Never
              impatient. Always there.
            </p>
          </Reveal>
        </ScrollDepth>

        <ScrollDepth distance={12}>
          <Reveal
            delayInMilliseconds={120}
            className="relative overflow-hidden rounded-3xl border border-mist bg-mist/35 p-6 sm:p-10"
          >
          <div className="relative z-10">
            <div className="flex items-center justify-between border-b border-mist pb-5">
              <span className="font-mono text-[0.65rem] tracking-[0.2em] text-slate uppercase">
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
                          : {
                              scaleY: [0.55, 1, 0.7, 0.9, 0.55],
                            }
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
            <blockquote className="mt-8 max-w-2xl text-[clamp(1.65rem,3.8vw,3.25rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-pretty text-ink">
              “I’ve just been put on Workfront. How do I set up a job code?”
            </blockquote>
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-signal/10 blur-[80px]"
          />
          </Reveal>
        </ScrollDepth>
      </div>
    </section>
  );
}
