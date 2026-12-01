import type { Metadata } from "next";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import Tag from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "About — Blockchain & Integration Engineer",
  description:
    "Learn about Sharon Emmanuel, a Solidity, TypeScript and Web3 integration engineer working across DeFi, cross-chain systems and educational platforms.",
};

const timeline = [
  { year: "August 2025 — Present", label: "BLOCKCHAIN DEVELOPER · ED3HUB" },
  { year: "January 2026 — December 2026", label: "BLOCKCHAIN DEVELOPER · BLOCKFUSE LABS" },
  { year: "August 2026 — Present", label: "SOFTWARE ENGINEERING INSTRUCTOR · BLOCKFUSE LABS" },
];

const education = [
  { title: "B.Tech — Applied Geophysics", organization: "Abubakar Tafawa Balewa University", year: "2024" },
  { title: "Software Development", organization: "Nascomsoft Embedded, Bauchi", year: "2024" },
  { title: "Blockchain Engineering", organization: "Blockfuse Labs, Jos", year: "2026" },
  { title: "Solidity Smart Contract Development", organization: "Cyfrin Updraft", year: "Professional Certification" },
];

const capabilities = [
  ["Smart Contract Engineering", "Design and implement secure protocol logic with access control, financial accounting and failure-safe state transitions."],
  ["Blockchain & Protocol Integration", "Connect smart contracts to applications, RPC infrastructure, events and cross-chain services."],
  ["DeFi & Financial Infrastructure", "Build collateral, lending, escrow, staking, crowdfunding, stablecoin and settlement workflows."],
  ["Cross-Chain Systems", "Coordinate financial obligations and protocol interactions across EVM and non-EVM networks."],
  ["Web3 Frontend Applications", "Create responsive, wallet-connected interfaces with reliable contract and asynchronous state handling."],
  ["Smart Contract Testing & Security", "Apply unit, fuzz, invariant and integration testing plus replay protection and edge-case remediation."],
  ["Technical Documentation & Developer Enablement", "Turn complex protocol behavior into practical documentation, exercises and developer resources."],
];

const contributions = [
  ["Veritasor", "Cookie consent enforcement, consent-aware browser storage, preference synchronization and privacy regression testing."],
  ["StellarProof", "Reusable frontend pagination, offset-based navigation, loading/error/empty states and pagination metadata validation."],
  ["RevMarket", "Staging API integration remediation, API revision compatibility and process lifecycle or cleanup reliability."],
  ["Soroban Quest", "Stellar Soroban smart contract feature implementation and test improvements."],
];

export default function AboutPage() {
  return (
    <div id="about" className="max-w-screen-2xl mx-auto w-full px-page-mobile md:px-page-desktop pt-20 pb-24 md:pt-28 md:pb-32">
      {/* Hero */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section">
        <div className="md:col-span-7 md:col-start-6">
          <Eyebrow className="mb-4 block">01/ ABOUT</Eyebrow>
          <h1 className="font-display text-headline-mobile md:text-display mb-8 tracking-[-0.055em]">
            BLOCKCHAIN ENGINEERING AT THE PROTOCOL LAYER
          </h1>
        </div>
      </section>

      {/* Portrait & Bio */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section items-start">
        <div className="md:col-span-5 relative mb-12 md:mb-0">
          <div className="border-t border-editorial-border pt-4 mb-4">
            <Eyebrow>FIG. 1 / PORTRAIT</Eyebrow>
          </div>
          <div className="w-full aspect-[3/4] border border-editorial-border bg-surface flex items-center justify-center overflow-hidden">
            <Image
              src="/Portfolio-Img2.png"
              alt="Sharon Emmanuel"
              width={1086}
              height={1448}
              sizes="(min-width: 1536px) 555px, (min-width: 768px) 40vw, 100vw"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <div className="border-t border-editorial-border pt-4 mb-8">
            <Eyebrow>02/ BIO</Eyebrow>
          </div>
          <div className="font-body text-body-lg text-foreground max-w-2xl space-y-6">
            <h2 className="font-display text-headline-md tracking-[-0.035em]">The story behind the code</h2>
            <p>
              I am a Blockchain and Software Engineer with software development experience since 2024, specializing in Solidity, TypeScript, smart contract engineering and end-to-end Web3 integrations.
            </p>
            <p>
              My work goes beyond writing smart contracts. I design financial protocols, integrate blockchain networks with modern applications, investigate infrastructure challenges and build secure, reliable decentralized products.
            </p>
            <p>
              My experience spans Ethereum and EVM-compatible networks, NEAR, cross-chain automation, DeFi protocols, tokenized educational platforms and blockchain payment infrastructure.
            </p>
            <p>
              As a Software Engineering Instructor, I also mentor aspiring developers, simplify complex engineering concepts and help others develop practical problem-solving skills.
            </p>
            <p>
              I believe meaningful engineering is about understanding problems deeply, building reliable solutions and creating technology that delivers real value.
            </p>
          </div>
          <div className="mt-16 border-t border-editorial-border pt-8">
            <Eyebrow className="mb-6 block">METADATA</Eyebrow>
            <div className="flex flex-wrap gap-4">
              <Tag>BLOCKCHAIN INTEGRATION</Tag>
              <Tag>WEB3 FRONTEND</Tag>
              <Tag>SMART CONTRACTS</Tag>
              <Tag>SOLIDITY</Tag>
              <Tag>TYPESCRIPT</Tag>
              <Tag>FOUNDRY</Tag>
              <Tag>DEFI</Tag>
              <Tag>NEAR / RUST</Tag>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-12 border-t border-editorial-border pt-4 mb-12">
          <Eyebrow>03/ TIMELINE</Eyebrow>
        </div>
        <div className="md:col-span-8 md:col-start-3">
          <ul>
            {timeline.map((item) => (
              <li
                key={item.year}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 py-8 border-b border-editorial-border group"
              >
                <div className="font-mono text-label text-muted">
                  {item.year}
                </div>
                <div className="md:col-span-3 font-display text-headline-md transition-transform duration-300 group-hover:translate-x-2">
                  {item.label}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mt-section">
        <div className="md:col-span-12 border-t border-editorial-border pt-4 mb-10">
          <Eyebrow>04/ WHAT I BUILD</Eyebrow>
        </div>
        {capabilities.map(([title, description], index) => (
          <article key={title} className="md:col-span-6 border-t border-editorial-border py-6">
            <span className="font-mono text-label text-muted">0{index + 1}</span>
            <h2 className="mt-3 font-display text-headline-md">{title}</h2>
            <p className="mt-3 max-w-xl font-body text-body-md text-muted-variant">{description}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mt-section">
        <div className="md:col-span-12 border-t border-editorial-border pt-4 mb-10">
          <Eyebrow>05/ OPEN-SOURCE CONTRIBUTIONS</Eyebrow>
        </div>
        {contributions.map(([name, description]) => (
          <article key={name} className="md:col-span-6 border-t border-editorial-border py-6">
            <h2 className="font-display text-headline-md">{name}</h2>
            <p className="mt-3 max-w-xl font-body text-body-md text-muted-variant">{description}</p>
            <p className="mt-4 font-mono text-label uppercase text-muted">Contribution status requires repository verification</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mt-section">
        <div className="md:col-span-12 border-t border-editorial-border pt-4 mb-10">
          <Eyebrow>06/ EDUCATION &amp; CERTIFICATIONS</Eyebrow>
        </div>
        <div className="md:col-span-8 md:col-start-3">
          {education.map((item) => (
            <div key={`${item.organization}-${item.title}`} className="grid gap-2 border-b border-editorial-border py-6 md:grid-cols-4">
              <div className="font-mono text-label text-muted">{item.year}</div>
              <div className="md:col-span-3">
                <h2 className="font-display text-headline-md">{item.title}</h2>
                <p className="mt-2 font-body text-body-md text-muted-variant">{item.organization}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
