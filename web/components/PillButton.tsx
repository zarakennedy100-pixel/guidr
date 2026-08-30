"use client";

import { type ReactNode } from "react";
import { MagneticCta } from "@/components/MagneticCta";

type PillButtonProps = {
  children: ReactNode;
  href?: string;
  tone?: "signal" | "ink";
  showArrow?: boolean;
};

export function PillButton({
  children,
  href,
  tone = "signal",
  showArrow = true,
}: PillButtonProps) {
  return (
    <MagneticCta
      href={href}
      tone={tone}
      showArrow={showArrow}
    >
      {children}
    </MagneticCta>
  );
}
