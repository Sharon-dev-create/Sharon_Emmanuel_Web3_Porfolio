import Eyebrow from "@/components/ui/Eyebrow";
import { contributions } from "@/data/contributions";

export default function OpenSourceContributions() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="px-page-mobile py-20 md:px-page-desktop md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-9 flex flex-col gap-4 md:mb-12">
          <Eyebrow>02 — OPEN SOURCE CONTRIBUTIONS</Eyebrow>
          <h2
            id="open-source-heading"
            className="max-w-3xl font-display text-[clamp(2.3rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.055em]"
          >
            Merged work in open source
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-7">
          {contributions.map((contribution) => (
            <article
              key={contribution.project}
              className="flex min-h-[250px] flex-col rounded-2xl border border-editorial-border bg-surface p-5 sm:p-6 md:min-h-[280px] md:p-7"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent-green">
                  {contribution.project}
                </span>
                <span className="rounded-full border border-editorial-border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted">
                  Merged
                </span>
              </div>
              <h3 className="mb-3 font-display text-xl font-medium leading-tight tracking-[-0.04em] md:text-2xl">
                {contribution.title}
              </h3>
              <p className="mb-7 text-sm leading-6 text-muted-variant">
                {contribution.description}
              </p>
              <a
                href={contribution.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-fit font-mono text-[10px] uppercase tracking-[0.09em] text-foreground underline underline-offset-4 transition-colors hover:text-accent-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green"
              >
                View {contribution.project} PR {contribution.pullRequest}
                <span aria-hidden="true"> ↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
