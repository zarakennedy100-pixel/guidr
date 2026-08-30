import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

export function WaitlistSection() {
  return (
    <section
      id="waitlist"
      className="flex min-h-[100svh] flex-col justify-center bg-ink px-6 py-28 text-paper sm:px-10 sm:py-40"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <Reveal>
          <h2 className="max-w-[16ch] text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.96] font-semibold tracking-[-0.045em] text-balance text-paper">
            See it on your stack.
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-[1.6] text-pretty text-mist/70 sm:mt-10 sm:text-xl">
            Tell us where your people get stuck. We&rsquo;ll show you Guidr
            running inside the software they already use.
          </p>
        </Reveal>

        <Reveal delayInMilliseconds={100}>
          <WaitlistForm />
        </Reveal>
      </div>

      <footer className="mx-auto mt-28 flex w-full max-w-[1400px] items-center justify-between border-t border-mist/15 pt-8 sm:mt-40">
        <div className="flex items-center gap-2.5">
          <Image
            src="/brand/guidr-icon-dark.png"
            alt=""
            width={467}
            height={465}
            className="h-5 w-5"
          />
          <span className="text-sm font-semibold tracking-[-0.01em] text-paper">
            Guidr
          </span>
        </div>
        <p className="font-mono text-[0.7rem] tracking-[0.12em] text-mist/40">
          © {new Date().getFullYear()}
        </p>
      </footer>
    </section>
  );
}
