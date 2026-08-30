import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

type GuidanceStep = {
  number: string;
  title: string;
  description: string;
};

const guidanceSteps: GuidanceStep[] = [
  {
    number: "01",
    title: "Tell Guidr your stack",
    description:
      "Name the tools your team actually works in, and how your company expects them to be used.",
  },
  {
    number: "02",
    title: "Guidr builds the guidance layer",
    description:
      "Your workflows become live, in-app guidance — not a folder of recordings nobody opens.",
  },
  {
    number: "03",
    title: "Every employee gets a guide",
    description:
      "A desktop voice guide walks each person through their own work, click by click, when they ask.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-t border-mist bg-paper px-6 py-28 sm:px-10 sm:py-40 lg:py-52">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionEyebrow label="How it works" />
        </Reveal>

        <ol className="mt-16 sm:mt-24">
          {guidanceSteps.map((guidanceStep, guidanceStepIndex) => (
            <Reveal
              key={guidanceStep.number}
              delayInMilliseconds={guidanceStepIndex * 100}
            >
              <li className="grid grid-cols-1 gap-8 border-t border-mist py-16 sm:py-24 lg:grid-cols-[10rem_1fr_20rem] lg:gap-16">
                <span className="font-mono text-sm tracking-[0.2em] text-slate/60">
                  {guidanceStep.number}
                </span>

                <h3 className="text-[clamp(1.9rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-ink">
                  {guidanceStep.title}
                </h3>

                <p className="text-base leading-[1.65] text-pretty text-slate lg:pt-3 lg:text-lg">
                  {guidanceStep.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
