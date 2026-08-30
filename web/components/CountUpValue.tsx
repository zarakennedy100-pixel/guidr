"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CountUpValueProps = {
  value: string;
  className?: string;
};

type ParsedCountValue = {
  leadingText: string;
  numericCore: string;
  trailingText: string;
};

function parseCountValue(value: string): ParsedCountValue {
  const numericMatch = value.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/);

  if (!numericMatch) {
    return { leadingText: "", numericCore: value, trailingText: "" };
  }

  return {
    leadingText: numericMatch[1],
    numericCore: numericMatch[2],
    trailingText: numericMatch[3],
  };
}

function formatAnimatedNumber(numberValue: number, numericCore: string) {
  const hasDecimalPlaces = numericCore.includes(".");
  const decimalPlaces = hasDecimalPlaces
    ? numericCore.split(".")[1].length
    : 0;
  const roundedNumber = hasDecimalPlaces
    ? numberValue.toFixed(decimalPlaces)
    : Math.round(numberValue).toString();
  const [wholeNumber, decimalPart] = roundedNumber.split(".");
  const formattedWholeNumber = Number(wholeNumber).toLocaleString("en-US");

  return decimalPart
    ? `${formattedWholeNumber}.${decimalPart}`
    : formattedWholeNumber;
}

export function CountUpValue({ value, className }: CountUpValueProps) {
  const reducedMotion = useReducedMotion();
  const valueReference = useRef<HTMLSpanElement>(null);
  const hasEnteredViewport = useInView(valueReference, {
    once: true,
    amount: 0.5,
  });
  const parsedCountValue = parseCountValue(value);
  const numericValue = Number(parsedCountValue.numericCore.replaceAll(",", ""));
  const [displayedNumericCore, setDisplayedNumericCore] = useState(
    parsedCountValue.numericCore,
  );

  useEffect(() => {
    if (reducedMotion || !hasEnteredViewport || Number.isNaN(numericValue)) {
      return;
    }

    let animationFrameIdentifier = 0;
    const animationStartTime = performance.now();

    function animateCountUp(currentTime: number) {
      const elapsedMilliseconds = currentTime - animationStartTime;
      const animationProgress = Math.min(elapsedMilliseconds / 1600, 1);
      const easedProgress = 1 - Math.pow(1 - animationProgress, 4);
      const currentNumber = numericValue * easedProgress;

      setDisplayedNumericCore(
        animationProgress === 1
          ? parsedCountValue.numericCore
          : formatAnimatedNumber(currentNumber, parsedCountValue.numericCore),
      );

      if (animationProgress < 1) {
        animationFrameIdentifier = requestAnimationFrame(animateCountUp);
      }
    }

    animationFrameIdentifier = requestAnimationFrame(animateCountUp);

    return () => cancelAnimationFrame(animationFrameIdentifier);
  }, [
    hasEnteredViewport,
    numericValue,
    parsedCountValue.numericCore,
    reducedMotion,
  ]);

  const displayedValue = reducedMotion
    ? value
    : `${parsedCountValue.leadingText}${displayedNumericCore}${parsedCountValue.trailingText}`;

  return (
    <span ref={valueReference} className={className}>
      {displayedValue}
    </span>
  );
}
