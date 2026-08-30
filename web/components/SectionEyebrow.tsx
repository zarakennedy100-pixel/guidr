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
      className={`flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.22em] uppercase ${
        tone === "onInk" ? "text-mist/60" : "text-slate"
      }`}
    >
      <span aria-hidden className="inline-block h-1.5 w-1.5 bg-signal" />
      {label}
    </p>
  );
}
