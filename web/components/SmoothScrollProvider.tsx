"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    const reducedMotionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let smoothScrollInstance: Lenis | null = null;
    let animationFrameIdentifier = 0;

    function startSmoothScroll() {
      if (smoothScrollInstance || reducedMotionPreference.matches) {
        return;
      }

      smoothScrollInstance = new Lenis({
        duration: 1.05,
        easing: (progress) => 1 - Math.pow(1 - progress, 4),
        smoothWheel: true,
        autoRaf: false,
      });
      document.documentElement.dataset.smoothScroll = "lenis";

      function renderSmoothScroll(frameTime: number) {
        smoothScrollInstance?.raf(frameTime);
        animationFrameIdentifier = window.requestAnimationFrame(
          renderSmoothScroll,
        );
      }

      animationFrameIdentifier =
        window.requestAnimationFrame(renderSmoothScroll);
    }

    function stopSmoothScroll() {
      if (animationFrameIdentifier) {
        window.cancelAnimationFrame(animationFrameIdentifier);
        animationFrameIdentifier = 0;
      }

      smoothScrollInstance?.destroy();
      smoothScrollInstance = null;
      delete document.documentElement.dataset.smoothScroll;
    }

    function handleAnchorClick(mouseEvent: globalThis.MouseEvent) {
      const clickedElement = mouseEvent.target;
      if (!(clickedElement instanceof Element)) {
        return;
      }

      const anchorElement = clickedElement.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const anchorTarget = anchorElement?.getAttribute("href");
      if (!anchorElement || !anchorTarget || anchorTarget === "#") {
        return;
      }

      const targetElement = document.querySelector<HTMLElement>(anchorTarget);
      if (!targetElement) {
        return;
      }

      if (!smoothScrollInstance || reducedMotionPreference.matches) {
        return;
      }

      mouseEvent.preventDefault();
      smoothScrollInstance.scrollTo(targetElement);
      window.history.pushState(null, "", anchorTarget);
    }

    function handleReducedMotionPreferenceChange() {
      if (reducedMotionPreference.matches) {
        stopSmoothScroll();
      } else {
        startSmoothScroll();
      }
    }

    startSmoothScroll();
    document.addEventListener("click", handleAnchorClick);
    reducedMotionPreference.addEventListener(
      "change",
      handleReducedMotionPreferenceChange,
    );

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      reducedMotionPreference.removeEventListener(
        "change",
        handleReducedMotionPreferenceChange,
      );
      stopSmoothScroll();
    };
  }, []);

  return <>{children}</>;
}
