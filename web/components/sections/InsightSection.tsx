import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { WordRevealText } from "@/components/WordRevealText";

export function InsightSection() {
  return (
    <section className="bg-paper px-6 py-24 pb-20 sm:px-10 sm:py-32 sm:pb-24 lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <SectionEyebrow label="The insight" />
        </Reveal>

        <Reveal delayInMilliseconds={80}>
          <div className="mt-10 space-y-8 text-lg leading-[1.7] text-pretty text-slate sm:mt-14 sm:text-xl">
            <WordRevealText>
              At Saatchi &amp; Saatchi, rolling out Workfront took a month of
              onboarding. There were tutorials over lunch, every day. The
              sessions were recorded so anyone who missed one could catch up.
            </WordRevealText>
            <WordRevealText>
              Nobody watched the recordings. The same questions came back the
              following week, and the week after that — not because the training
              was bad, but because the answer arrived weeks before the moment
              anyone actually needed it.
            </WordRevealText>
          </div>
        </Reveal>

        <Reveal delayInMilliseconds={160} className="relative">
          <figure className="relative flex min-h-[55vh] flex-col justify-center py-16 sm:py-20">
            <span aria-hidden className="hairline-draw relative z-10 block h-px w-16 bg-signal" />
            <span aria-hidden className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/10 blur-[90px]" />
            <blockquote className="relative z-10 mt-10 text-[clamp(1.6rem,4.2vw,3rem)] leading-[1.18] font-semibold tracking-[-0.03em] text-balance text-ink">
              &ldquo;People don&rsquo;t learn software from tutorials. They learn
              it from a person guiding them through their own work, at the
              moment they&rsquo;re stuck.&rdquo;
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
