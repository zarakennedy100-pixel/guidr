import { Reveal } from "@/components/Reveal";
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
    <section className="bg-ink px-6 py-28 text-paper sm:px-10 sm:py-40 lg:py-48">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionEyebrow label="The problem" tone="onInk" />
          <h2 className="mt-8 max-w-4xl text-[clamp(2rem,5.5vw,4.25rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-balance text-paper">
            Nobody is short on software. They&rsquo;re short on someone to show
            them.
          </h2>
        </Reveal>

        <dl className="mt-20 sm:mt-28">
          {statCallouts.map((statCallout, statCalloutIndex) => (
            <Reveal
              key={statCallout.index}
              delayInMilliseconds={statCalloutIndex * 80}
            >
              <div className="grid grid-cols-1 gap-8 border-t border-mist/15 py-12 sm:py-16 lg:grid-cols-[7rem_1fr] lg:gap-12">
                <div className="flex items-baseline gap-4 lg:block">
                  <span className="font-mono text-xs tracking-[0.2em] text-mist/40">
                    {statCallout.index}
                  </span>
                </div>

                <div>
                  <dt className="max-w-2xl text-xl leading-[1.35] font-medium text-pretty text-paper sm:text-2xl">
                    {statCallout.headline}
                  </dt>

                  <dd className="mt-10 sm:mt-12">
                    <div
                      className={`grid gap-10 sm:gap-12 ${
                        statCallout.metrics.length === 1
                          ? "grid-cols-1"
                          : "grid-cols-1 sm:grid-cols-3"
                      }`}
                    >
                      {statCallout.metrics.map((statMetric) => (
                        <div key={statMetric.label}>
                          <p className="text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-paper">
                            {statMetric.value}
                          </p>
                          <p className="mt-4 max-w-xs text-sm leading-[1.5] text-mist/60 sm:text-base">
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
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
