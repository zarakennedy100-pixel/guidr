import { type ReactNode } from "react";
import { BentoCard } from "@/components/BentoCard";
import { CursorAwareSurface } from "@/components/CursorAwareSurface";
import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";

type QuadrantGridItem = {
  title: string;
  description: string;
  icon: ReactNode;
};

type QuadrantGridProps = {
  items: QuadrantGridItem[];
  className?: string;
};

export function QuadrantGrid({ items, className }: QuadrantGridProps) {
  return (
    <BentoCard
      className={[
        "grid grid-cols-1 sm:grid-cols-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item, itemIndex) => (
        <Reveal
          key={item.title}
          delayInMilliseconds={itemIndex * 100}
          className={`min-w-0 ${
            itemIndex > 0
              ? "border-t border-mist/15 sm:border-l sm:border-t-0"
              : ""
          }`}
        >
          <ScrollDepth distance={12}>
            <CursorAwareSurface className="h-full p-6 sm:p-8 lg:p-10">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper/[0.06] text-signal">
                {item.icon}
              </span>
              <h3 className="mt-8 text-xl font-medium tracking-[-0.02em] text-paper">
                {item.title}
              </h3>
              <p className="mt-4 text-[0.95rem] leading-[1.55] text-paper/70">
                {item.description}
              </p>
            </CursorAwareSurface>
          </ScrollDepth>
        </Reveal>
      ))}
    </BentoCard>
  );
}
