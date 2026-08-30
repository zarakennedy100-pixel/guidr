"use client";

import { useReducedMotion } from "framer-motion";
import { CursorAwareSurface } from "@/components/CursorAwareSurface";
import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const earlyPartnerCards = [
  "Born from a 10,000-person Workfront migration at a global agency network. A month of tutorials, daily lunch sessions, and the same questions every week.",
  "Piloting now with enterprise teams mid-migration.",
];

function EarlyPartnerCard({
  cardText,
  cardIndex,
}: {
  cardText: string;
  cardIndex: number;
}) {
  return (
    <CursorAwareSurface className="w-[min(34rem,calc(100vw-3rem))] shrink-0 rounded-[24px] border border-mist/15 bg-paper/[0.03] p-6 text-paper sm:p-8 lg:w-[min(42rem,calc(50vw-4rem))] lg:p-10">
      <article>
      <blockquote className="text-[clamp(1.35rem,2.4vw,2.2rem)] leading-[1.25] font-medium tracking-[-0.025em] text-pretty">
        {cardText}
      </blockquote>
      {cardIndex === 1 && (
        <a
          href="#waitlist"
          className="mt-8 inline-flex items-center font-mono text-xs tracking-[0.16em] text-paper/60 uppercase underline decoration-signal decoration-2 underline-offset-8 transition-colors hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
        >
          Become a design partner →
        </a>
      )}
      </article>
    </CursorAwareSurface>
  );
}

export function EarlyPartnersSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      data-surface="ink"
      className="overflow-hidden bg-void px-6 py-24 text-paper sm:px-10 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <ScrollDepth>
          <Reveal>
          <SectionEyebrow label="Early partners" tone="onInk" />
          <h2 className="mt-8 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance text-paper">
            Built with teams in the middle of real rollouts.
          </h2>
          </Reveal>
        </ScrollDepth>
      </div>

      <div className="partner-marquee mt-16 overflow-hidden sm:mt-20">
        {reducedMotion ? (
          <div className="mx-auto grid max-w-[1200px] gap-4 sm:grid-cols-2">
            {earlyPartnerCards.map((cardText, cardIndex) => (
              <EarlyPartnerCard
                key={cardText}
                cardText={cardText}
                cardIndex={cardIndex}
              />
            ))}
          </div>
        ) : (
          <div className="partner-marquee-track flex w-max">
            {[0, 1].map((trackIndex) => (
              <div
                key={trackIndex}
                aria-hidden={trackIndex === 1}
                className="flex shrink-0 gap-6 pr-6"
              >
                {earlyPartnerCards.map((cardText, cardIndex) => (
                  <ScrollDepth
                    key={`${trackIndex}-${cardText}`}
                    distance={12}
                    className="shrink-0"
                  >
                    <EarlyPartnerCard
                      cardText={cardText}
                      cardIndex={cardIndex}
                    />
                  </ScrollDepth>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
