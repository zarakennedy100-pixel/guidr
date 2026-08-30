"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export function StickyNav() {
  const [hasScrolledPastHeroTop, setHasScrolledPastHeroTop] = useState(false);

  useEffect(() => {
    function handleWindowScroll() {
      setHasScrolledPastHeroTop(window.scrollY > 24);
    }

    handleWindowScroll();
    window.addEventListener("scroll", handleWindowScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
    };
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-mist/15 bg-void/80 text-paper backdrop-blur-xl"
    >
      <ScrollProgressBar />
      <nav
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 transition-[padding] duration-500 sm:px-10 ${
          hasScrolledPastHeroTop ? "py-3 sm:py-4" : "py-5 sm:py-6"
        }`}
      >
        <a
          href="#top"
          className="flex cursor-pointer items-center gap-2.5"
          aria-label="Guidr home"
        >
          <Image
            src="/brand/guidr-icon-dark.png"
            alt=""
            width={467}
            height={465}
            priority
            className={`transition-[height,width] duration-500 ${
              hasScrolledPastHeroTop ? "h-5 w-5 sm:h-6 sm:w-6" : "h-6 w-6 sm:h-7 sm:w-7"
            }`}
          />
          <span className="text-lg font-semibold tracking-[-0.02em] text-current sm:text-xl">
            Guidr
          </span>
        </a>

        <a
          href="#waitlist"
          className="cursor-pointer rounded-full bg-signal px-5 py-2.5 text-xs font-medium tracking-wide text-ink transition-[opacity] duration-300 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal sm:px-6 sm:text-sm"
        >
          Join the waitlist
        </a>
      </nav>
    </header>
  );
}
