export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-gradient-to-b from-paper via-paper to-mist/60"
    >
      <div className="aurora-a absolute -left-[22vw] -top-[25vw] h-[68vw] w-[68vw] rounded-full bg-signal/35 blur-[110px]" />
      <div className="aurora-b absolute -bottom-[22vw] -right-[20vw] h-[68vw] w-[68vw] rounded-full bg-mist/55 blur-[110px]" />
    </div>
  );
}
