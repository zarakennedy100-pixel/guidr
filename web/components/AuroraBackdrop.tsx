export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-gradient-to-b from-paper via-paper to-mist/60"
    >
      <div className="aurora-a absolute -left-[18vw] -top-[12vw] h-[60vw] w-[60vw] rounded-full bg-signal/25 blur-[100px]" />
      <div className="aurora-b absolute -bottom-[18vw] -right-[16vw] h-[60vw] w-[60vw] rounded-full bg-ink/15 blur-[100px]" />
    </div>
  );
}
