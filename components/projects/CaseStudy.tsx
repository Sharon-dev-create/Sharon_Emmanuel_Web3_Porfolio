import Eyebrow from "@/components/ui/Eyebrow";
import Tag from "@/components/ui/Tag";
import GlassButton from "@/components/ui/GlassButton";
import ImagePlaceholder from "./ImagePlaceholder";
import Image from "next/image";
import type { Project } from "@/data/projects";

export default function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="max-w-screen-2xl mx-auto w-full px-page-mobile md:px-page-desktop pt-24 pb-section">
      {/* Header */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-24">
        <div className="md:col-span-2">
          <Eyebrow>{project.number}/ PROJECT</Eyebrow>
        </div>
        <div className="md:col-span-8">
          <h1 className="font-display text-headline-mobile md:text-headline-lg mb-8">
            {project.title}
          </h1>
          <p className="font-body text-body-lg text-foreground/80 max-w-2xl mb-8">
            {project.summary}
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            {project.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <div className="flex flex-wrap gap-6">
            <GlassButton href={project.github} external arrow="external">
              SOURCE CODE
            </GlassButton>
            {project.slug === "covenant" && (
              <GlassButton href="https://github.com/Sharon-dev-create/covenant/blob/main/docs/M4E2_LIVE_FINANCIAL_EXECUTION.md" external arrow="external">
                TESTNET RECEIPTS
              </GlassButton>
            )}
            {project.liveUrl && (
              <GlassButton href={project.liveUrl} variant="primary" external arrow="external">
                VIEW LIVE PROJECT
              </GlassButton>
            )}
          </div>
        </div>
      </section>

      <ImagePlaceholder
        label={`FIG. ${project.number} / ${project.name}`}
        image={project.image}
        href={project.imageHref ?? project.liveUrl}
        className="h-72 md:h-[420px] mb-section"
      />

      {project.slug === "covenant" && (
        <section id="frontend-proof" className="mb-section scroll-mt-24 border-t border-editorial-border pt-8">
          <Eyebrow>FRONTEND FLOW / COVENANT</Eyebrow>
          <h2 className="mt-3 font-display text-headline-md">Repayment draft and wallet state</h2>
          <p className="mt-4 max-w-3xl text-body-md text-muted-variant">
            A borrower checks the current debt, prepares a repayment amount, then reviews the transaction before sending it. Editing the amount clears the prepared draft so the user cannot submit a simulation for an amount that is no longer on screen. After a delayed response or network change, the app should refresh the debt and require a new draft before continuing.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 font-mono text-label uppercase">
            <GlassButton href="https://github.com/Sharon-dev-create/covenant/tree/main" variant="compact" external arrow="external">Covenant source</GlassButton>
          </div>
          <p className="mt-4 max-w-3xl font-mono text-[10px] uppercase text-muted">The public evidence reviewed documents the read and event model; it does not expose a screenshot or browser test proving delayed-response and network-change handling.</p>
        </section>
      )}

      {project.architectureImage && (
        <figure className="mb-section border border-editorial-border bg-panel/60 p-4 md:p-8">
          <Image
            src={project.architectureImage}
            alt={`System architecture diagram for ${project.name}`}
            width={1600}
            height={760}
            sizes="(max-width: 768px) 100vw, 80vw"
            className="h-auto w-full"
          />
          <figcaption className="mt-4 font-mono text-label uppercase tracking-widest text-muted">
            Architecture and trust boundaries · Development foundation
          </figcaption>
        </figure>
      )}

      {/* Concepts */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section border-t border-editorial-border pt-12">
        <div className="md:col-span-2">
          <Eyebrow>KEY CONCEPTS</Eyebrow>
        </div>
        <div className="md:col-span-10">
          <div className="flex flex-wrap gap-3">
            {project.concepts.map((concept) => (
              <Tag key={concept}>{concept.toUpperCase()}</Tag>
            ))}
          </div>
        </div>
      </section>

      {/* Sections */}
      {project.sections.map((section, i) => (
        <section
          key={section.heading}
          className={`grid grid-cols-1 md:grid-cols-12 gap-gutter py-12 border-editorial-border ${
            i === 0 ? "border-t" : "border-t"
          }`}
        >
          <div className="md:col-span-2">
            <Eyebrow>{String(i + 1).padStart(2, "0")}/</Eyebrow>
            <h2 className="font-display text-headline-md mt-2">
              {section.heading}
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">
            {section.body.map((para, j) => (
              <p
                key={j}
                className="font-body text-body-md text-foreground/80 max-w-2xl"
              >
                {para}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
