import type { ReactNode } from "react";
import Eyebrow from "@/components/ui/Eyebrow";

type CapabilityIcon =
  | "contract"
  | "integration"
  | "finance"
  | "frontend"
  | "security"
  | "enablement";

const icons: Record<CapabilityIcon, ReactNode> = {
  contract: (
    <>
      <path d="M7 3.75h7l4 4v12.5H7z" />
      <path d="M14 3.75v4h4M10 12h5M10 15.5h5" />
    </>
  ),
  integration: (
    <>
      <circle cx="12" cy="5" r="2.25" />
      <circle cx="6" cy="17" r="2.25" />
      <circle cx="18" cy="17" r="2.25" />
      <path d="M10.9 7 7.1 15M13.1 7l3.8 8M8.25 17h7.5" />
    </>
  ),
  finance: (
    <>
      <path d="M3.5 9h17L12 4 3.5 9Z" />
      <path d="M5 10v7m4-7v7m6-7v7m4-7v7M3.5 19h17M2.5 21h19" />
    </>
  ),
  frontend: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
      <path d="M3.5 8.5h17M7 6.5h.01M10 6.5h.01M9 12l-2 2 2 2m6-4 2 2-2 2m-2.5-4.5-1 5" />
    </>
  ),
  security: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.2-2.8 7.5-7 9-4.2-1.5-7-4.8-7-9V6l7-2.5Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  enablement: (
    <>
      <path d="M4 5.5c3.2-.8 5.9-.2 8 1.5 2.1-1.7 4.8-2.3 8-1.5v13c-3.2-.8-5.9-.2-8 1.5-2.1-1.7-4.8-2.3-8-1.5v-13Z" />
      <path d="M12 7v13" />
    </>
  ),
};

const capabilities: {
  title: string;
  description: string;
  icon: CapabilityIcon;
}[] = [
  {
    title: "Smart Contract Engineering",
    description:
      "Design and develop secure Solidity smart contracts with robust authorization, financial logic and automated testing.",
    icon: "contract",
  },
  {
    title: "Blockchain & Protocol Integration",
    description:
      "Connect smart contracts, wallets, RPC services, APIs and applications across blockchain ecosystems.",
    icon: "integration",
  },
  {
    title: "DeFi & Financial Infrastructure",
    description:
      "Build lending, collateral management, stablecoin, escrow, payment and financial settlement systems.",
    icon: "finance",
  },
  {
    title: "Web3 Frontend Engineering",
    description:
      "Develop responsive, intuitive decentralized applications using React, Next.js, TypeScript and modern Web3 libraries.",
    icon: "frontend",
  },
  {
    title: "Testing & Security",
    description:
      "Improve reliability through unit, integration, fuzz, invariant and regression testing, vulnerability remediation and edge-case analysis.",
    icon: "security",
  },
  {
    title: "Developer Enablement",
    description:
      "Create technical documentation, reusable development resources, integration guides and practical engineering training.",
    icon: "enablement",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="bg-background px-page-mobile py-20 md:px-page-desktop md:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-12 md:items-end">
          <div className="md:col-span-3">
            <Eyebrow>02 / WHAT I CAN DO</Eyebrow>
          </div>
          <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.03] tracking-[-0.055em] md:col-span-8 md:col-start-5">
            Engineering solutions built for real-world impact.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <article
              key={capability.title}
              className="group flex min-h-64 flex-col border border-editorial-border bg-background/70 p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-[0_14px_35px_rgba(32,33,30,0.07)] md:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-7 text-accent-green transition-transform duration-300 group-hover:scale-105"
                >
                  {icons[capability.icon]}
                </svg>
                <span className="font-mono text-label text-muted">
                  0{index + 1}
                </span>
              </div>
              <h3 className="font-display text-headline-md tracking-[-0.025em]">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-variant md:text-base">
                {capability.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
