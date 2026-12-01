import Eyebrow from "@/components/ui/Eyebrow";

const stages = [
  {
    title: "Discovery & Requirements",
    description:
      "Understand the problem, product objectives, users, technical constraints and success criteria.",
  },
  {
    title: "Architecture & System Design",
    description:
      "Define smart contract architecture, data models, integration boundaries, security assumptions and system behavior.",
  },
  {
    title: "Development & Integration",
    description:
      "Implement smart contracts, frontend interfaces, APIs and blockchain integrations with tools that fit the product and its constraints.",
  },
  {
    title: "Testing & Security",
    description:
      "Validate expected behavior and edge cases through focused unit, integration, fuzz and invariant testing, then address findings.",
  },
  {
    title: "Delivery & Iteration",
    description:
      "Prepare clear technical handoff, support deployment workflows and use feedback to improve reliability and the user experience.",
  },
];

export default function EngineeringProcess() {
  return (
    <section
      id="process"
      className="px-page-mobile py-20 md:px-page-desktop md:py-28"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-gutter">
        <div className="md:col-span-5">
          <Eyebrow className="mb-6 block">03 / HOW I WORK</Eyebrow>
          <h2 className="max-w-xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.03] tracking-[-0.055em]">
            From complex problems to reliable products.
          </h2>
          <div className="mt-7 max-w-lg space-y-5 font-body text-body-md text-muted-variant">
            <p>
              I approach engineering with a focus on understanding problems
              deeply, designing reliable systems and delivering solutions that
              work beyond the happy path.
            </p>
            <p>
              From initial discovery to deployment, my process emphasizes
              security, maintainability, technical correctness and meaningful
              user experiences.
            </p>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="border-t border-editorial-border">
            {stages.map((stage, index) => (
              <details
                key={stage.title}
                className="group border-b border-editorial-border"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&::-webkit-details-marker]:hidden md:py-6">
                  <span className="shrink-0 font-mono text-label text-muted">
                    0{index + 1}
                  </span>
                  <span className="flex-1 font-display text-lg tracking-[-0.025em] md:text-xl">
                    {stage.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center border border-editorial-border font-mono text-base text-muted transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 pl-10 pr-10 text-sm leading-6 text-muted-variant md:text-base">
                  {stage.description}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
