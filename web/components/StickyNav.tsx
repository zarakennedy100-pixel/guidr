"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function StickyNav() {
  const [hasScrolledPastHeroTop, setHasScrolledPastHeroTop] = useState(false);

  useEffect(() => {
    function handleWindowScroll() {
      setHasScrolledPastHeroTop(window.scrollY > 24);
    }

    handleWindowScroll();
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleWindowScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        hasScrolledPastHeroTop
          ? "border-b border-mist bg-paper/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 sm:px-10 sm:py-6">
        <a
          href="#top"
          className="flex cursor-pointer items-center gap-2.5"
          aria-label="Guidr home"
        >
          <Image
            src="/brand/guidr-icon.png"
            alt=""
            width={467}
            height={465}
            priority
            className="h-6 w-6 sm:h-7 sm:w-7"
          />
          <span className="text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
            Guidr
          </span>
        </a>

        <a
          href="#waitlist"
          className="cursor-pointer rounded-full bg-ink px-5 py-2.5 text-xs font-medium tracking-wide text-paper transition-opacity duration-300 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal sm:px-6 sm:text-sm"
        >
          Join the waitlist
        </a>
      </nav>
    </header>
  );
}
