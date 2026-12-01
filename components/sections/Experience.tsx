import Eyebrow from "@/components/ui/Eyebrow";
import Tag from "@/components/ui/Tag";

export default function Experience() {
  const roles = [
    {
      period: "August 2025 — Present",
      title: "Blockchain Developer",
      organization: "Ed3Hub",
      summary:
        "Develop and integrate smart contract functionality into educational workflows, including token incentives, NFT certificates, course payments, escrow, instructor withdrawals and platform fees.",
      tags: ["Solidity", "Ethereum", "Foundry", "OpenZeppelin", "ERC-20", "ERC-721"],
    },
    {
      period: "January 2026 — December 2026",
      title: "Blockchain Developer — Internship",
      organization: "Blockfuse Labs · Hybrid",
      summary:
        "Engineer and deploy Solidity contracts with a focus on security and gas efficiency; integrate Ethers.js and Web3.js interfaces; research zero-knowledge proofs and troubleshoot transaction, RPC and node connectivity workflows.",
      tags: ["Solidity", "Ethereum", "Foundry", "Ethers.js", "Web3.js", "Linux", "Git"],
    },
    {
      period: "August 2026 — Present",
      title: "Software Engineering Instructor",
      organization: "Blockfuse Labs",
      summary:
        "Mentor 14 aspiring software engineers through internet fundamentals, Linux, Git, GitHub, HTML, CSS and JavaScript, with live coding, code reviews, exercises and collaborative project work.",
      tags: ["JavaScript", "HTML", "CSS", "Git", "GitHub", "Linux"],
    },
  ];

  return (
    <section id="experience" className="bg-[#eeede5] px-page-mobile md:px-page-desktop py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-2">
          <Eyebrow>03/ EXPERIENCE</Eyebrow>
        </div>
        <div className="md:col-span-9">
          <h2 className="font-display text-headline-mobile md:text-headline-lg">Professional experience.</h2>
          <div className="mt-10 border-t border-editorial-border">
            {roles.map((role) => (
              <div key={`${role.organization}-${role.title}`} className="grid gap-4 border-b border-editorial-border py-8 md:grid-cols-4">
                <span className="font-mono text-label uppercase text-muted">{role.period}</span>
                <div className="md:col-span-3">
                  <h3 className="font-display text-headline-md">{role.title}</h3>
                  <p className="mt-2 font-mono text-label uppercase text-accent-green">{role.organization}</p>
                  <p className="mt-5 max-w-2xl font-body text-body-md text-foreground/75">{role.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
