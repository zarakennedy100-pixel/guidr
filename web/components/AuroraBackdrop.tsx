export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-void"
    >
      <div className="aurora-a absolute -left-[22vw] -top-[25vw] h-[68vw] w-[68vw] rounded-full bg-signal/20 blur-[120px]" />
      <div className="aurora-b absolute -bottom-[22vw] -right-[20vw] h-[68vw] w-[68vw] rounded-full bg-mist/10 blur-[130px]" />
      <div className="absolute -bottom-[60%] left-[18%] h-[125%] w-[64%] rounded-[50%] border border-signal/25" />
    </div>
  );
}
