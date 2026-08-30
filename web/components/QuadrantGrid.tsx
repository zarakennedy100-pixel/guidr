import { BentoCard } from "@/components/BentoCard";
import { CursorAwareSurface } from "@/components/CursorAwareSurface";
import { Reveal } from "@/components/Reveal";
import { ScrollDepth } from "@/components/ScrollDepth";

type QuadrantGridItem = {
  title: string;
  description: string;
};

type QuadrantGridProps = {
  items: QuadrantGridItem[];
  className?: string;
};

export function QuadrantGrid({ items, className }: QuadrantGridProps) {
  return (
    <BentoCard
      className={className}
      contentClassName="grid grid-cols-1 lg:grid-cols-3"
    >
      {items.map((item, itemIndex) => (
        <Reveal
          key={item.title}
          delayInMilliseconds={itemIndex * 100}
          className={`min-w-0 ${
            itemIndex > 0
              ? "border-t border-mist/15 lg:border-l lg:border-t-0"
              : ""
          }`}
        >
          <ScrollDepth distance={12}>
            <CursorAwareSurface className="h-full p-6 sm:p-8 lg:p-10">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-paper">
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
