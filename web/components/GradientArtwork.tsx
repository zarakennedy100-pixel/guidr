type GradientArtworkProps = {
  className?: string;
};

export function GradientArtwork({ className }: GradientArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 overflow-hidden", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-signal/20 blur-[100px]" />
      <span className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-mist/10 blur-[120px]" />
      <span className="absolute -bottom-[55%] left-[12%] h-[125%] w-[78%] rounded-[50%] border border-signal/30" />
      <span className="absolute -bottom-[65%] left-[18%] h-[125%] w-[70%] rounded-[50%] border border-paper/10" />
    </div>
  );
}
