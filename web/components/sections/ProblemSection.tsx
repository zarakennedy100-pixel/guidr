"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { CountUpValue } from "@/components/CountUpValue";
import { SectionEyebrow } from "@/components/SectionEyebrow";

type StatMetric = {
  value: string;
  label: string;
};

type StatCallout = {
  index: string;
  headline: string;
  metrics: StatMetric[];
  source: string;
};

const statCallouts: StatCallout[] = [
  {
    index: "01",
    headline: "Companies already pay for training. It isn’t landing.",
    metrics: [
      { value: "$102.8B", label: "US training spend, 2025" },
      { value: "$874", label: "Spent per employee" },
      { value: "40hrs", label: "Training hours per employee" },
    ],
    source: "Training Magazine, 2025 Training Industry Report",
  },
  {
    index: "02",
    headline: "The software works. The rollout doesn’t.",
    metrics: [
      {
        value: "70%",
        label: "Of software implementations fail on adoption, not technology",
      },
    ],
    source: "Gartner, BCG and McKinsey, via MeltingSpot",
  },
  {
    index: "03",
    headline: "Every tool bought is another tool nobody was taught.",
    metrics: [
      { value: "291", label: "Apps per enterprise" },
      { value: "51%", label: "Of those apps go unused" },
      { value: "$18M", label: "Wasted per year" },
    ],
    source: "SpeakWise, 2026",
  },
  {
    index: "04",
    headline: "So new starters spend most of their first year catching up.",
    metrics: [
      { value: "8–12", label: "Months to full productivity" },
      { value: "12%", label: "Of employees say onboarding is done well" },
    ],
    source: "SHRM and Gallup",
  },
];

export function ProblemSection() {
  return (
    <section
      data-surface="ink"
      className="bg-ink px-6 py-24 text-paper sm:px-10 sm:py-32 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid min-w-0 gap-16 lg:grid-cols-[minmax(0,32rem)_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <Reveal>
              <SectionEyebrow label="The problem" tone="onInk" />
              <h2 className="mt-8 max-w-4xl text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-balance text-paper">
                Nobody is short on software. They&rsquo;re short on someone to
                show them.
              </h2>
            </Reveal>
          </div>

          <dl className="min-w-0 space-y-0">
            {statCallouts.map((statCallout, statCalloutIndex) => (
              <Reveal
                key={statCallout.index}
                delayInMilliseconds={statCalloutIndex * 80}
                className="group relative"
              >
                <StatCalloutContent statCallout={statCallout} />
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function StatCalloutContent({ statCallout }: { statCallout: StatCallout }) {
  const statCalloutReference = useRef<HTMLDivElement>(null);
  const isStatCalloutInView = useInView(statCalloutReference, {
    amount: 0.2,
  });

  return (
    <div
      ref={statCalloutReference}
      className="relative grid min-w-0 grid-cols-1 gap-8 py-8 transition-transform duration-500 group-hover:-translate-y-1 sm:py-10 lg:grid-cols-[5rem_minmax(0,1fr)] lg:gap-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-5 -z-0 font-mono text-[clamp(6rem,18vw,14rem)] leading-none tracking-[-0.08em] text-mist/[0.04]"
      >
        {statCallout.index}
      </span>
      <div className="relative z-10 flex items-baseline gap-4 lg:block">
        <span
          className={`font-mono text-xs tracking-[0.2em] transition-colors duration-500 ${
            isStatCalloutInView ? "text-signal" : "text-mist/40"
          }`}
        >
          {statCallout.index}
        </span>
      </div>

      <div className="relative z-10">
        <span aria-hidden="true" className="hairline-draw absolute inset-x-0 -top-10 h-px bg-signal/40 sm:-top-12" />
        <dt className="max-w-2xl text-xl leading-[1.35] font-medium text-pretty text-paper transition-colors duration-500 group-hover:text-paper sm:text-2xl">
          {statCallout.headline}
        </dt>

        <dd className="mt-10 sm:mt-12">
            <div
              className={`grid min-w-0 gap-8 sm:gap-10 ${
              statCallout.metrics.length === 1
                ? "grid-cols-1"
                : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {statCallout.metrics.map((statMetric) => (
              <div key={statMetric.label} className="min-w-0">
                <p className="text-[clamp(2.25rem,4vw,4rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-paper">
                  <CountUpValue value={statMetric.value} />
                </p>
                <p className="mt-4 max-w-xs text-sm leading-[1.5] text-mist/60 transition-colors duration-500 group-hover:text-mist/85 sm:text-base">
                  {statMetric.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 font-mono text-[0.7rem] tracking-[0.12em] text-mist/35 sm:mt-12">
            Source: {statCallout.source}
          </p>
        </dd>
      </div>
    </div>
  );
}
