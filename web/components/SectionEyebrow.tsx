type SectionEyebrowProps = {
  label: string;
  tone?: "onPaper" | "onInk";
};

export function SectionEyebrow({
  label,
  tone = "onPaper",
}: SectionEyebrowProps) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.18em] uppercase ${
        tone === "onInk" ? "text-paper/65" : "text-paper/60"
      }`}
    >
      <span aria-hidden className="inline-block h-1 w-2 rounded-full bg-signal" />
      {label}
      <span aria-hidden className="h-px flex-1 bg-mist/15" />
    </p>
  );
}
