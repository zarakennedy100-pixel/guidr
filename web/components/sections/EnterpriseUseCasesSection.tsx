import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

type EnterpriseUseCase = {
  leadIn: string;
  description: string;
};

const enterpriseUseCases: EnterpriseUseCase[] = [
  {
    leadIn: "Roll out new software.",
    description: "Adoption without lunch-hour tutorials.",
  },
  {
    leadIn: "Make migrations stick.",
    description:
      "People do their real job in the new tool — so they don't drift back to the old one.",
  },
  {
    leadIn: "Onboard new starters.",
    description: "Day one comes with someone to ask. Every tool, every time.",
  },
];

export function EnterpriseUseCasesSection() {
  return (
    <section className="border-t border-mist bg-paper px-6 py-24 sm:px-10 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionEyebrow label="What enterprises use it for" />
        </Reveal>

        <div className="mt-12 border-t border-mist">
          {enterpriseUseCases.map((enterpriseUseCase, enterpriseUseCaseIndex) => (
            <Reveal
              key={enterpriseUseCase.leadIn}
              delayInMilliseconds={enterpriseUseCaseIndex * 100}
              className="group grid gap-5 border-b border-mist py-10 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:items-baseline sm:gap-12 sm:py-14 lg:gap-24 lg:py-16"
            >
              <p className="text-[clamp(1.75rem,4vw,4rem)] leading-none font-semibold tracking-[-0.04em] text-ink transition-transform duration-500 group-hover:translate-x-2">
                {enterpriseUseCase.leadIn}
              </p>
              <p className="max-w-2xl text-lg leading-[1.5] text-pretty text-slate sm:text-xl lg:text-2xl">
                {enterpriseUseCase.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
