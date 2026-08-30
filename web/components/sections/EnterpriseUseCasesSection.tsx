import { QuadrantGrid } from "@/components/QuadrantGrid";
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
      "People do their real job in the new tool, so they don’t drift back to the old one.",
  },
  {
    leadIn: "Onboard new starters.",
    description: "Day one comes with someone to ask.",
  },
];

export function EnterpriseUseCasesSection() {
  return (
    <section
      data-surface="ink"
      className="border-t border-mist/15 bg-void px-6 py-24 text-paper sm:px-10 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionEyebrow label="What enterprises use it for" tone="onInk" />
        </Reveal>

        <QuadrantGrid
          className="mt-12"
          items={enterpriseUseCases.map((enterpriseUseCase, enterpriseUseCaseIndex) => ({
            title: enterpriseUseCase.leadIn,
            description: enterpriseUseCase.description,
            icon: (
              <svg
                aria-hidden="true"
                fill="none"
                height="16"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  d={
                    enterpriseUseCaseIndex === 0
                      ? "M3 8h10M8 3v10"
                      : enterpriseUseCaseIndex === 1
                        ? "M3 5h10M3 8h7M3 11h4"
                        : "M4 3v10M4 8h8M12 8v5"
                  }
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.25"
                />
              </svg>
            ),
          }))}
        />
      </div>
    </section>
  );
}
