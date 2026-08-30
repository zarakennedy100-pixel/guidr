import Image from "next/image";

export function Footer() {
  return (
    <footer data-surface="ink" className="bg-void px-6 pb-8 text-paper sm:px-10">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 border-t border-mist/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex items-center gap-2.5">
            <Image
              src="/brand/guidr-icon-dark.png"
              alt=""
              width={467}
              height={465}
              className="h-5 w-5"
            />
            <span className="text-sm font-semibold tracking-[-0.01em]">
              Guidr
            </span>
          </div>
          <span className="text-sm text-paper/40">Guidance, not documentation.</span>
        </div>
        <p className="font-mono text-[0.7rem] tracking-[0.12em] text-paper/40">
          © 2026 Guidr
        </p>
      </div>
    </footer>
  );
}
