import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export function InsightSection() {
  return (
    <section className="bg-paper px-6 py-28 sm:px-10 sm:py-40 lg:py-52">
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <SectionEyebrow label="The insight" />
        </Reveal>

        <Reveal delayInMilliseconds={80}>
          <div className="mt-10 space-y-8 text-lg leading-[1.7] text-pretty text-slate sm:mt-14 sm:text-xl">
            <p>
              At Saatchi &amp; Saatchi, rolling out Workfront took a month of
              onboarding. There were tutorials over lunch, every day. The
              sessions were recorded so anyone who missed one could catch up.
            </p>
            <p>
              Nobody watched the recordings. The same questions came back the
              following week, and the week after that — not because the training
              was bad, but because the answer arrived weeks before the moment
              anyone actually needed it.
            </p>
          </div>
        </Reveal>

        <Reveal delayInMilliseconds={160}>
          <figure className="mt-20 sm:mt-28">
            <span aria-hidden className="block h-px w-16 bg-signal" />
            <blockquote className="mt-10 text-[clamp(1.6rem,4.2vw,3rem)] leading-[1.18] font-semibold tracking-[-0.03em] text-balance text-ink">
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
