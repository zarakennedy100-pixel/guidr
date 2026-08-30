"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in milliseconds before this element starts its reveal transition. */
  delayInMilliseconds?: number;
  className?: string;
  as?: "div" | "section" | "li" | "p" | "span";
};

/**
 * Fades and slides its children into place the first time they scroll into
 * view. The motion is intentionally restrained — a single settle, no bounce.
 */
export function Reveal({
  children,
  delayInMilliseconds = 0,
  className,
  as: ElementTag = "div",
}: RevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [hasBeenRevealed, setHasBeenRevealed] = useState(false);

  useEffect(() => {
    const elementToObserve = elementRef.current;
    if (!elementToObserve) return;

    const intersectionObserver = new IntersectionObserver(
      (observerEntries) => {
        for (const observerEntry of observerEntries) {
          if (observerEntry.isIntersecting) {
            setHasBeenRevealed(true);
            intersectionObserver.disconnect();
          }
        }
      },
      // Trigger slightly before the element is fully on screen so the reveal
      // finishes as the reader arrives at it rather than after.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    intersectionObserver.observe(elementToObserve);
    return () => intersectionObserver.disconnect();
  }, []);

  return (
    <ElementTag
      ref={elementRef as React.RefObject<never>}
      className={["reveal", className].filter(Boolean).join(" ")}
      data-revealed={hasBeenRevealed ? "true" : "false"}
      style={{ transitionDelay: `${delayInMilliseconds}ms` }}
    >
      {children}
    </ElementTag>
  );
}
