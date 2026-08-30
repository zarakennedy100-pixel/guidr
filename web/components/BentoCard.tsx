import { type ReactNode } from "react";

type BentoCardProps = {
  children: ReactNode;
  className?: string;
  artwork?: ReactNode;
  contentClassName?: string;
};

export function BentoCard({
  children,
  className,
  artwork,
  contentClassName,
}: BentoCardProps) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-[24px] border border-mist/15 bg-paper/[0.03]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {artwork}
      <div
        className={["relative z-10", contentClassName]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </div>
  );
}
