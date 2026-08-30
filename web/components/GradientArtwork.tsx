type GradientArtworkProps = {
  className?: string;
  variant?: "default" | "closing";
};

export function GradientArtwork({
  className,
  variant = "default",
}: GradientArtworkProps) {
  const isClosingArtwork = variant === "closing";

  return (
    <div
      aria-hidden="true"
      className={["pointer-events-none absolute inset-0 overflow-hidden", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        className={[
          "absolute rounded-full blur-[100px]",
          isClosingArtwork
            ? "-bottom-24 left-[18%] h-[30rem] w-[64%] bg-signal/35 blur-[90px]"
            : "-left-24 -top-24 h-72 w-72 bg-signal/20",
        ].join(" ")}
      />
      <span
        className={[
          "absolute rounded-full",
          isClosingArtwork
            ? "-bottom-40 -right-24 h-[30rem] w-[30rem] bg-mist/18 blur-[110px]"
            : "-bottom-40 -right-24 h-[28rem] w-[28rem] bg-mist/10 blur-[120px]",
        ].join(" ")}
      />
      <span
        className={[
          "absolute rounded-[50%] border",
          isClosingArtwork
            ? "-bottom-[58%] left-[8%] h-[145%] w-[84%] border-signal/65"
            : "-bottom-[55%] left-[12%] h-[125%] w-[78%] border-signal/30",
        ].join(" ")}
      />
      <span
        className={[
          "absolute rounded-[50%] border",
          isClosingArtwork
            ? "-bottom-[68%] left-[14%] h-[145%] w-[76%] border-paper/20"
            : "-bottom-[65%] left-[18%] h-[125%] w-[70%] border-paper/10",
        ].join(" ")}
      />
    </div>
  );
}
