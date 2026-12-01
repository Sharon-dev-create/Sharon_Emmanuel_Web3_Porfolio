export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming languages",
    skills: [
      "Solidity", "TypeScript", "JavaScript", "Rust", "HTML", "CSS",
    ],
  },
  {
    title: "Smart contract engineering",
    skills: [
      "Foundry", "Hardhat", "OpenZeppelin", "Chainlink", "ERC-20", "ERC-721",
      "Smart contract architecture", "Role-based access control",
      "Financial accounting invariants", "Gas optimization", "Smart contract security",
    ],
  },
  {
    title: "Blockchain ecosystems",
    skills: [
      "Ethereum", "Base", "Unichain", "NEAR Protocol", "Reactive Network",
      "Stellar Soroban", "Arc",
    ],
  },
  {
    title: "Web3 integration",
    skills: [
      "Viem", "Wagmi", "Ethers.js", "Web3.js", "RainbowKit",
      "Wallet integration", "RPC integration", "Contract ABI integration",
      "Cross-chain communication", "Event-driven applications",
    ],
  },
  {
    title: "Frontend engineering",
    skills: [
      "React", "Next.js", "Tailwind CSS", "Framer Motion",
      "Responsive web development", "Custom React hooks",
      "API integration", "Asynchronous state management",
    ],
  },
  {
    title: "Backend & data infrastructure",
    skills: [
      "Node.js", "REST APIs", "PostgreSQL", "Supabase",
      "Database migrations", "Service integration",
    ],
  },
  {
    title: "Testing & security",
    skills: [
      "Unit testing", "Integration testing", "Fuzz testing", "Invariant testing",
      "Regression testing", "Vulnerability remediation", "Edge-case analysis",
      "Replay protection", "Failure recovery",
    ],
  },
  {
    title: "Engineering practices",
    skills: [
      "Git and GitHub", "Linux and Bash", "npm and pnpm", "Vercel",
      "System design", "Technical documentation", "Code reviews",
      "Open-source collaboration", "Developer mentorship",
    ],
  },
];
