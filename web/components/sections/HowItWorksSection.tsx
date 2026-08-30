"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { GuidancePanel } from "@/components/GuidancePanel";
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
  const howItWorksSectionReference = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: howItWorksSectionReference,
    offset: ["start end", "end start"],
  });
  const progressRailScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (sectionScrollProgress) => {
    if (!reducedMotion) {
      setActiveStepIndex(Math.min(2, Math.floor(sectionScrollProgress * 3)));
    }
  });

  return (
    <section
      ref={howItWorksSectionReference}
      className="border-t border-mist bg-paper px-6 py-20 sm:px-10 sm:py-28 lg:pt-20 lg:pb-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionEyebrow label="How it works" />
        </Reveal>

        <div className="mt-12 lg:grid lg:grid-cols-[8rem_1fr] lg:gap-12 xl:grid-cols-[9rem_1fr] xl:gap-16">
          <aside className="sticky top-1/3 hidden h-fit lg:block">
            <div className="flex gap-6">
              <div className="relative h-48 w-px bg-mist">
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
                        ? "text-3xl font-semibold text-signal"
                        : "text-sm text-slate/45"
                    }`}
                  >
                    {guidanceStep.number}
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <ol className="mt-12 lg:col-start-2 lg:row-start-1 lg:mt-0">
          {guidanceSteps.map((guidanceStep) => (
            <motion.li
              key={guidanceStep.number}
              initial={reducedMotion ? false : { opacity: 0.4, scale: 0.97 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ amount: 0.55, once: false }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 border-t border-mist py-16 sm:py-24 lg:min-h-[52vh] lg:grid-cols-[minmax(0,1fr)_18rem] lg:content-center lg:gap-14 lg:py-12 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-20"
            >
              <span className="font-mono text-sm tracking-[0.2em] text-slate/60 lg:hidden">
                {guidanceStep.number}
              </span>
              <div className="min-w-0">
                <h3 className="text-[clamp(1.9rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-ink">
                  {guidanceStep.title}
                </h3>
                <p className="mt-6 max-w-xl text-base leading-[1.65] text-pretty text-slate sm:mt-8 lg:mt-10 lg:text-lg">
                  {guidanceStep.description}
                </p>
              </div>
              <GuidancePanel
                stepNumber={guidanceStep.number}
                className="min-h-52 p-4 sm:min-h-56 sm:p-5 lg:min-h-64 lg:p-5 xl:min-h-72 xl:p-7"
              />
            </motion.li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
