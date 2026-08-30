export function HeroSection() {
  return (
    <section
      id="top"
      className="flex min-h-[100svh] flex-col items-center justify-center px-6 pt-28 pb-24 text-center sm:px-10"
    >
      <div className="hero-settle mx-auto max-w-[1100px]">
        <h1 className="text-[clamp(2.75rem,10.5vw,9rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-balance text-ink">
          Guidance, not documentation
          <span className="text-signal">.</span>
        </h1>

        <p className="mx-auto mt-10 max-w-2xl text-lg leading-[1.6] text-pretty text-slate sm:mt-12 sm:text-xl md:text-2xl">
          Guidr is a desktop voice guide, tasked by your company, that teaches
          your people how to use your tech stack — inside the real software,
          click by click, in their own time.
        </p>

        <div className="mt-14 sm:mt-16">
          <a
            href="#waitlist"
            className="inline-block cursor-pointer rounded-full bg-signal px-9 py-4 text-sm font-semibold tracking-wide text-ink transition-opacity duration-300 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:px-10 sm:py-5 sm:text-base"
          >
            See it on your stack
          </a>
        </div>
      </div>
    </section>
  );
}
