"use client";

import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";
import { BentoCard } from "@/components/BentoCard";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export function ProblemSection() {
  return (
    <section
      data-surface="ink"
      className="bg-void px-6 py-24 text-paper sm:px-10 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <ScrollDepth>
          <Reveal>
            <SectionEyebrow label="The problem" tone="onInk" />
          </Reveal>
        </ScrollDepth>

        <BentoCard className="mt-12">
          <ScrollDepth className="min-w-0 p-7 sm:p-10 lg:p-14">
            <Reveal delayInMilliseconds={100}>
              <h2 className="max-w-3xl text-[clamp(2rem,3.4vw,3rem)] leading-[1.2] font-normal tracking-[-0.02em] text-balance text-paper">
                Companies buy software faster than people can learn it.
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-[1.6] text-pretty text-paper/72 sm:text-xl">
                Training sessions, recordings, PDFs. All forgotten by the time
                the real work starts. That’s why{" "}
                <span className="whitespace-nowrap font-medium text-signal">
                  70%
                </span>{" "}
                of rollouts fail on adoption, not technology.
              </p>
              <p className="mt-6 font-mono text-[0.7rem] tracking-[0.12em] text-paper/45">
                Source: Gartner, BCG and McKinsey, via MeltingSpot
              </p>
            </Reveal>
          </ScrollDepth>
        </BentoCard>
      </div>
    </section>
  );
}
