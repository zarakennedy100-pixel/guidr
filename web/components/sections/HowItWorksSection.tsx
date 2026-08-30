"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { GuidancePanel } from "@/components/GuidancePanel";
import { BentoCard } from "@/components/BentoCard";
import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";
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
    description: "What you run, what you’re rolling out.",
  },
  {
    number: "02",
    title: "Guidr builds the guidance layer",
    description: "Your docs and workflows become live, spoken guidance.",
  },
  {
    number: "03",
    title: "Every employee gets a guide",
    description: "On their desktop, from day one.",
  },
];

export function HowItWorksSection() {
  const howItWorksSectionReference = useRef<HTMLElement>(null);
  const guidanceStepReferences = useRef<(HTMLLIElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: howItWorksSectionReference,
    offset: ["start end", "end start"],
  });
  const progressRailScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    function updateActiveStepIndex() {
      const viewportCenterPosition = window.innerHeight / 2;
      let nearestStepIndex = 0;
      let nearestStepDistance = Number.POSITIVE_INFINITY;

      guidanceStepReferences.current.forEach(
        (guidanceStepReference, guidanceStepIndex) => {
          if (!guidanceStepReference) {
            return;
          }

          const guidanceStepBounds =
            guidanceStepReference.getBoundingClientRect();
          const guidanceStepCenterPosition =
            guidanceStepBounds.top + guidanceStepBounds.height / 2;
          const guidanceStepDistance = Math.abs(
            guidanceStepCenterPosition - viewportCenterPosition,
          );

          if (guidanceStepDistance < nearestStepDistance) {
            nearestStepDistance = guidanceStepDistance;
            nearestStepIndex = guidanceStepIndex;
          }
        },
      );

      setActiveStepIndex(nearestStepIndex);
    }

    updateActiveStepIndex();
    window.addEventListener("scroll", updateActiveStepIndex, { passive: true });
    window.addEventListener("resize", updateActiveStepIndex);

    return () => {
      window.removeEventListener("scroll", updateActiveStepIndex);
      window.removeEventListener("resize", updateActiveStepIndex);
    };
  }, []);

  return (
    <section
      ref={howItWorksSectionReference}
      data-surface="ink"
      className="border-t border-mist/15 bg-void px-6 py-20 text-paper sm:px-10 sm:py-28 lg:pt-20 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionEyebrow label="How it works" />
        </Reveal>

        <div className="mt-12 lg:grid lg:grid-cols-[5rem_1fr] lg:gap-8 xl:grid-cols-[6rem_1fr] xl:gap-10">
          <aside className="sticky top-1/3 hidden h-fit lg:block">
            <div className="flex gap-6">
              <div className="relative h-48 w-px bg-mist/20">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 block h-full origin-top bg-signal"
                  style={reducedMotion ? undefined : { scaleY: progressRailScale }}
                />
              </div>
              <ol className="flex flex-col justify-between">
                {guidanceSteps.map((guidanceStep, guidanceStepIndex) => (
                  <li
                    key={guidanceStep.number}
                    className={`font-mono tracking-[0.2em] transition-[color,font-size] duration-500 ${
                      guidanceStepIndex === activeStepIndex
                        ? "text-3xl font-medium text-signal"
                        : "text-sm text-paper/30"
                    }`}
                  >
                    {guidanceStep.number}
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <ol className="mt-12 lg:col-start-2 lg:row-start-1 lg:mt-0">
          {guidanceSteps.map((guidanceStep, guidanceStepIndex) => (
            <motion.li
              key={guidanceStep.number}
              ref={(guidanceStepElement) => {
                guidanceStepReferences.current[guidanceStepIndex] =
                  guidanceStepElement;
              }}
              initial={reducedMotion ? false : { opacity: 0.4, scale: 0.97 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ amount: 0.55, once: false }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 border-t border-mist/15 py-16 sm:py-24 lg:min-h-[52vh] lg:grid-cols-[minmax(0,1fr)_18rem] lg:content-center lg:gap-14 lg:py-12 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-20"
            >
              <span className="font-mono text-sm tracking-[0.2em] text-paper/45 lg:hidden">
                {guidanceStep.number}
              </span>
              <ScrollDepth className="min-w-0">
                <div>
                  <h3 className="text-[clamp(1.9rem,5vw,3rem)] leading-[1.2] font-normal tracking-[-0.02em] text-balance text-paper">
                    {guidanceStep.title}
                  </h3>
                  <p className="mt-6 max-w-xl text-base leading-[1.65] text-pretty text-paper/72 sm:mt-8 lg:mt-10 lg:text-lg">
                    {guidanceStep.description}
                  </p>
                </div>
              </ScrollDepth>
              <ScrollDepth distance={12} className="min-w-0">
                <BentoCard className="border-signal/15 p-2">
                  <GuidancePanel
                  stepNumber={guidanceStep.number}
                    className="min-h-52 border-mist/15 bg-ink p-4 shadow-none sm:min-h-56 sm:p-5 lg:min-h-64 lg:p-5 xl:min-h-72 xl:p-7"
                  />
                </BentoCard>
              </ScrollDepth>
            </motion.li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
