"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { AuroraBackdrop } from "@/components/AuroraBackdrop";
import { MagneticCta } from "@/components/MagneticCta";

export function HeroSection() {
  const heroSectionReference = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroSectionReference,
    offset: ["start start", "end start"],
  });
  const heroContentVerticalOffset = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -80],
  );
  const heroContentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);

  return (
    <section
      ref={heroSectionReference}
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-24 text-center sm:px-10"
    >
      <AuroraBackdrop />

      <motion.div
        className="mx-auto max-w-[1120px] pb-20"
        style={
          reducedMotion
            ? undefined
            : { y: heroContentVerticalOffset, opacity: heroContentOpacity }
        }
      >
        <h1 className="text-[clamp(2.6rem,7.5vw,7.5rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-balance text-ink">
          <span className="line-mask">
            <span style={{ animationDelay: "0ms" }}>A voice guide that</span>
          </span>
          <span className="line-mask">
            <span style={{ animationDelay: "90ms" }}>teaches your people</span>
          </span>
          <span className="line-mask">
            <span style={{ animationDelay: "180ms" }}>your software —</span>
          </span>
          <span className="line-mask">
            <span style={{ animationDelay: "270ms" }}>
              inside the software<span className="text-signal">.</span>
            </span>
          </span>
        </h1>

        <p className="fade-rise mx-auto mt-10 max-w-3xl text-lg leading-[1.6] text-pretty text-slate sm:mt-12 sm:text-xl md:text-2xl [animation-delay:600ms]">
          Rollouts, migrations, onboarding. Guidr sits on every desktop and
          talks each employee through the real task, click by click — the moment
          they ask.
        </p>

        <div className="fade-rise mt-14 sm:mt-16 [animation-delay:760ms]">
          <MagneticCta
            href="#waitlist"
          >
            See it on your stack
          </MagneticCta>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="font-mono text-[0.6rem] tracking-[0.2em] text-slate uppercase">
          Scroll
        </span>
        <span className="scroll-cue relative block h-12 w-px overflow-hidden bg-mist" />
      </div>
    </section>
  );
}
