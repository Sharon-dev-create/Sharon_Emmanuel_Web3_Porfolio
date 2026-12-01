export type CaseStudySection = {
  heading: string;
  body: string[];
};

export type Project = {
  number: string;
  slug: string;
  name: string;
  image?: string;
  architectureImage?: string;
  title: string;
  summary: string;
  tags: string[];
  concepts: string[];
  github: string;
  liveUrl?: string;
  imageHref?: string;
  sections: CaseStudySection[];
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "covenant",
    name: "COVENANT",
    title: "COVENANT: CROSS-CHAIN CREDIT INFRASTRUCTURE",
    summary:
      "A cross-chain financial infrastructure project designed to coordinate obligations and settlement across blockchain networks.",
    tags: ["SOLIDITY", "BASE", "UNICHAIN", "REACTIVE"],
    concepts: [
      "Cross-chain credit obligations",
      "Collateral and repayment workflows",
      "Reactive cross-chain automation",
      "Financial safety invariants",
      "Callback authentication",
      "Replay protection",
    ],
    github: "https://github.com/Sharon-dev-create/covenant",
    sections: [
      {
        heading: "The problem",
        body: ["Financial obligations coordinated across multiple networks require explicit state, authenticated callbacks and recovery behavior to avoid inconsistent settlement."],
      },
      {
        heading: "Solution and contribution",
        body: ["Covenant explores Solidity-based financial protocol architecture for cross-chain credit coordination across Base and Unichain, with collateral and repayment workflows."],
      },
      {
        heading: "Engineering challenges",
        body: ["The design emphasizes callback authentication, replay protection, financial safety invariants, failure recovery and integration troubleshooting."],
      },
      {
        heading: "Testing and current status",
        body: ["The repository is used for development and testing. No production readiness or live deployment should be inferred until the implementation and operational evidence are verified."],
      },
    ],
  },
  {
    number: "06",
    slug: "disburse",
    name: "DISBURSE",
    image: "/disburse-dashboard.png",
    architectureImage: "/disburse-architecture.svg",
    title: "DISBURSE: NEAR PAYOUT ACCOUNTING FOUNDATION",
    summary:
      "A development foundation for teams that need campaign spending controls and a clear record of each payout. It combines a NEAR contract, a read-only TypeScript service foundation, PostgreSQL persistence, and a demo dashboard.",
    tags: ["RUST", "NEAR", "TYPESCRIPT", "POSTGRESQL", "NEXT.JS"],
    concepts: [
      "NEP-141 campaign funding",
      "Budget caps and payout reservations",
      "Role-based approval and execution controls",
      "Finalized event discovery",
      "Durable jobs and lease coordination",
      "Dry-run exact-output quote validation",
    ],
    github: "https://github.com/Sharon-dev-create/disburse",
    liveUrl: "/projects/disburse",
    sections: [
      {
        heading: "The problem",
        body: [
          "Teams paying contributors across blockchain networks need a reliable way to set budgets, coordinate payout states, and understand what evidence supports each outcome. Disburse is designed to make those controls and records explicit.",
        ],
      },
      {
        number: "03",
        slug: "ed3hub",
        name: "ED3HUB",
        title: "ED3HUB: WEB3 EDUCATIONAL INFRASTRUCTURE",
        summary:
          "A decentralized educational platform integrating learning workflows with blockchain payments, tokenized incentives and NFT credentials.",
        tags: ["SOLIDITY", "ETHEREUM", "ERC-20", "ERC-721"],
        concepts: [
          "Course enrollment and completion",
          "ETH and ERC-20 payments",
          "Escrow and payment distribution",
          "NFT certificate issuance",
          "Instructor withdrawals",
          "Platform fee configuration",
        ],
        github: "https://github.com/Sharon-dev-create/Ed3Hub-Smart-Contract",
        sections: [
          {
            heading: "The problem",
            body: ["Educational platforms need verifiable completion records and transparent payment flows while supporting configurable incentives and instructor payouts."],
          },
          {
            heading: "Solution and contribution",
            body: ["Ed3Hub integrates Solidity smart contract functionality with course enrollment, completion, payment, escrow and incentive workflows."],
          },
          {
            heading: "Security and testing",
            body: ["The implementation applies access control and reentrancy protection patterns and is supported by smart contract testing and deployment workflows."],
          },
          {
            heading: "Current status",
            body: ["The repository is the smart contract project for Ed3Hub. Deployment and production readiness should be verified separately."],
          },
        ],
      },
      {
        number: "04",
        slug: "fundflow",
        name: "FUNDFLOW",
        title: "FUNDFLOW: DECENTRALIZED CROWDFUNDING",
        summary:
          "A full-stack decentralized crowdfunding application for campaign creation and wallet-funded contributions.",
        tags: ["SOLIDITY", "NEXT.JS", "WAGMI", "VIEM", "RAINBOWKIT"],
        concepts: ["Campaign creation", "ETH contributions", "Wallet integration", "Ethereum Sepolia", "Funding deadlines"],
        github: "https://github.com/Sharon-dev-create/fundflow-crowdfunding-dapp",
        sections: [
          {
            heading: "Overview",
            body: ["FundFlow enables campaign creation and ETH contributions through a wallet-connected decentralized application."],
          },
          {
            heading: "Technology",
            body: ["The stack combines Solidity crowdfunding contracts with Next.js, Wagmi, Viem and RainbowKit, configured for Ethereum Sepolia development."],
          },
          {
            heading: "Testing and status",
            body: ["Campaign behavior should be validated in testnet environments. The repository and deployment evidence determine current development status."],
          },
        ],
      },
      {
        number: "05",
        slug: "stablecoin",
        name: "DSC ENGINE",
        title: "DSCENGINE: DECENTRALIZED STABLECOIN",
        summary:
          "A collateral-backed stablecoin protocol with minting, burning and liquidation mechanisms.",
        tags: ["SOLIDITY", "CHAINLINK", "FOUNDRY"],
        concepts: ["Collateral-backed minting", "Burning", "Liquidation", "Chainlink price feeds", "Fuzz testing", "Invariant testing"],
        github: "https://github.com/Sharon-dev-create/decentralized-stablecoin",
        sections: [
          {
            heading: "Protocol overview",
            body: ["DSCEngine explores collateral-backed stablecoin accounting, minting, burning and liquidation behavior."],
          },
          {
            heading: "Safety and testing",
            body: ["Chainlink price feeds support collateral valuation. Foundry fuzz and invariant tests are used to investigate protocol edge cases and accounting behavior."],
          },
        ],
      },
      {
        heading: "Solution and contribution",
        body: [
          "I am building this as a NEAR based payout accounting foundation. Its Rust near-sdk contract implements campaign funding, budget caps, payout reservations, role controls, pause controls, idempotency, and payout lifecycle records. NEP-141 funding is allowlisted and finalized event discovery is implemented.",
        ],
      },
      {
        heading: "Service and persistence",
        body: [
          "The TypeScript service has read-only NEAR views and an authenticated read-only HTTP host. PostgreSQL schemas and migrations support durable jobs, idempotency, lease coordination, and reconciliation components. It does not run a production worker, signer, or live payout submission.",
        ],
      },
      {
        heading: "Dashboard and architecture",
        body: [
          "The Next.js demo dashboard presents campaign, payout, and recipient information. Its records are illustrative, and campaign creation, funding, and payout initiation are unavailable. The architecture is contract state and finalized event discovery flowing through a read-only TypeScript service into PostgreSQL records and dashboard read views.",
        ],
      },
      {
        heading: "Engineering challenges and quote preview",
        body: [
          "The design addresses budget enforcement, separate authorization roles, durable idempotent jobs, lease coordination, and explicit reconciliation evidence. A 1Click adapter requests EXACT_OUTPUT quotes with dry: true and validates response fields and input budget using mock responses. A dry quote does not reserve liquidity or execute a payout, and the live quote route has not been tested.",
        ],
      },
      {
        heading: "Current status",
        body: [
          "Local Rust contract, service, and PostgreSQL tests have passed in recorded regression runs. The latest readiness evidence reports fresh checks passing in M5-F.1E, while controlled Testnet execution still requires separately approved account, deployment, and operational gates. There is no production deployment, live cross-chain payout submission, or completed end-to-end settlement. The dashboard is a local demo, not a live operational demonstration.",
        ],
      },
    ],
  },
  {
    number: "07",
    slug: "nextkey",
    name: "NEXTKEY",
    image: "/nextkey-homepage.png",
    title: "NEXTKEY: NON-CUSTODIAL CRYPTO INHERITANCE",
    summary:
      "A dead-man's-switch protocol for trustless digital asset inheritance. Ensures secure transfer of funds to beneficiaries after a predefined period of inactivity.",
    tags: ["SOLIDITY", "HARDHAT", "ERC-20"],
    liveUrl: "/projects/nextkey",
    imageHref: "https://nextkey-dapp.vercel.app/",
    concepts: [
      "VaultFactory",
      "Beneficiaries",
      "Guardian controls",
      "ERC-20 assets",
      "Check-in intervals",
      "Grace periods",
      "Claim delays",
      "Time-based state transitions",
    ],
    github: "https://github.com/Sharon-dev-create/nextkey_dapp",
    sections: [
      {
        heading: "Overview",
        body: [
          "NextKey is a non-custodial inheritance protocol for Ethereum assets. An owner deposits ETH or ERC-20 tokens into their own vault and designates beneficiaries who can claim those assets only after the owner stops checking in for an extended period.",
        ],
      },
      {
        heading: "VaultFactory architecture",
        body: [
          "A VaultFactory contract deploys an individual vault per owner, keeping each user's assets and configuration isolated from every other vault rather than pooling funds in a single shared contract.",
        ],
      },
      {
        heading: "Beneficiaries",
        body: [
          "Each vault owner defines one or more beneficiary addresses ahead of time. Beneficiaries have no access to the vault while the owner is active — their claim right only becomes exercisable once the vault has entered its inactivity state.",
        ],
      },
      {
        heading: "Guardian controls",
        body: [
          "An optional guardian role can be assigned by the owner to add a layer of oversight over sensitive changes — for example, pausing a claim in progress — without giving the guardian custody of the underlying assets.",
        ],
      },
      {
        heading: "Time-based claims",
        body: [
          "The vault owner performs periodic check-ins to signal they're still active. If a check-in interval is missed, the vault enters a grace period before beneficiaries are able to initiate a claim, and a further claim delay applies once a claim is initiated — giving the owner multiple windows to reassert control before assets move.",
        ],
      },
      {
        heading: "ERC-20 assets",
        body: [
          "Vaults support both native ETH and ERC-20 tokens, so an owner can configure inheritance for a mixed portfolio of assets within the same vault.",
        ],
      },
      {
        heading: "Frontend",
        body: [
          "The interface walks an owner through vault setup, beneficiary configuration, and check-ins, and gives beneficiaries visibility into a vault's current state once they're eligible to interact with it.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "Vault lifecycle logic — check-ins, grace periods, claim delays, and the transitions between them — is tested with Hardhat.",
        ],
      },
      {
        heading: "Deployment",
        body: [
          "Vaults and the VaultFactory are deployed via Hardhat scripts to Ethereum testnets during development.",
        ],
      },
    ],
  },
  {
    number: "08",
    slug: "crowdfunding",
    name: "CROWDFUNDING DAPP",
    image: "/Crowdfunding-dapp.png",
    title: "CROWDFUNDING DAPP: FULL-STACK CROWDFUNDING PROTOCOL",
    summary:
      "A full-stack decentralized crowdfunding application supporting campaign creation, ETH contributions, deadlines, and withdrawals with direct wallet integration.",
    tags: ["SOLIDITY", "FOUNDRY", "REACT"],
    concepts: [
      "Campaign creation",
      "ETH contributions",
      "Deadlines",
      "Withdrawals",
      "Wallet integration",
    ],
    github: "https://github.com/Sharon-dev-create/Crowdfunding-dApp",
    liveUrl: "https://crowdfunding-d-app-omega.vercel.app/",
    sections: [
      {
        heading: "Overview",
        body: [
          "A crowdfunding dApp where anyone can create a campaign with a funding goal and deadline, and contributors send ETH directly to the campaign contract to back it.",
        ],
      },
      {
        heading: "Smart Contract Design",
        body: [
          "Each campaign tracks its creator, funding goal, deadline, and total contributions on-chain. Once the deadline passes, the campaign's outcome determines whether the creator can withdraw the funds raised.",
        ],
      },
      {
        heading: "Frontend",
        body: [
          "Built with React and Vite, the interface lets a user browse active campaigns, connect a wallet, and contribute ETH or, as a campaign creator, trigger a withdrawal once the campaign has concluded.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "Campaign creation, contribution accounting, and the deadline-gated withdrawal logic are tested with Foundry.",
        ],
      },
      {
        heading: "Deployment",
        body: [
          "The contract is deployed to an Ethereum testnet, with the React/Vite frontend configured to point at the deployed address.",
        ],
      },
    ],
  },
  {
    number: "09",
    slug: "nexus",
    name: "NEXUS DEFI STAKING",
    image: "/nexus-homepage.png",
    title: "NEXUS: DEFI TOKEN STAKING PROTOCOL",
    summary:
      "A decentralized token staking protocol supporting ERC-20 staking, reward accumulation, reward claims, and withdrawals with a TypeScript frontend.",
    tags: ["SOLIDITY", "ERC-20", "TYPESCRIPT"],
    concepts: [
      "ERC-20 staking",
      "Reward accumulation",
      "Reward claims",
      "Withdrawals",
      "TypeScript frontend",
    ],
    github: "https://github.com/Sharon-dev-create/nexus-defi-staking-dapp",
    liveUrl: "https://nexus-defi-staking-dapp-jg2cb7nxm.vercel.app/",
    sections: [
      {
        heading: "Overview",
        body: [
          "Nexus is a staking protocol where users deposit an ERC-20 token into the staking contract and accrue rewards over time, which they can claim independently of withdrawing their staked balance.",
        ],
      },
      {
        heading: "Smart Contract Design",
        body: [
          "The contract tracks each staker's deposited balance and accumulated rewards separately, so claiming rewards and withdrawing staked tokens are two distinct actions rather than a single all-or-nothing exit.",
        ],
      },
      {
        heading: "Frontend",
        body: [
          "A TypeScript frontend surfaces a user's staked balance, accrued rewards, and the actions available to them — stake, claim, or withdraw — reading contract state directly.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "Staking, reward accumulation, claim, and withdrawal flows are covered by the project's test suite.",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
