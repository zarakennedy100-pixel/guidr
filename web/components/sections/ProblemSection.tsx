"use client";

import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export function ProblemSection() {
  return (
    <section
      data-surface="ink"
      className="bg-ink px-6 py-24 text-paper sm:px-10 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1100px]">
        <ScrollDepth>
          <Reveal>
            <SectionEyebrow label="The problem" tone="onInk" />
            <h2 className="mt-8 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-paper">
              Companies buy software faster than people can learn it.
            </h2>
          </Reveal>
        </ScrollDepth>

        <ScrollDepth distance={12}>
          <Reveal delayInMilliseconds={100} className="mt-14 max-w-4xl sm:mt-20">
            <p className="text-[clamp(1.35rem,2.8vw,2.5rem)] leading-[1.25] tracking-[-0.025em] text-pretty text-mist/80">
              Training sessions, recordings, PDFs. All forgotten by the time
              the real work starts. That’s why{" "}
              <span className="whitespace-nowrap font-semibold text-signal">
                70%
              </span>{" "}
              of rollouts fail on adoption, not technology.
            </p>
            <p className="mt-10 font-mono text-[0.7rem] tracking-[0.12em] text-mist/40">
              Source: Gartner, BCG and McKinsey, via MeltingSpot
            </p>
          </Reveal>
        </ScrollDepth>
      </div>
    </section>
  );
}
