export const contributions = [
  {
    project: "StellarProof",
    title: "React dashboard pagination",
    description:
      "Built and tested reusable pagination for the dashboard’s asset views, including loading, empty, error, and retry states. The implementation used mock data pending the live API.",
    pullRequest: "#1095",
    url: "https://github.com/Tybravo/StellarProof/pull/1095",
  },
  {
    project: "Veritasor",
    title: "Consent-aware frontend preferences",
    description:
      "Made non-essential browser preference storage respect functional cookie consent, with regression tests for consent withdrawal and delayed responses.",
    pullRequest: "#1075",
    url: "https://github.com/Veritasor/Veritasor-Frontend/pull/1075",
  },
  {
    project: "RevMarket",
    title: "Staging API integration",
    description:
      "Updated the staging rehearsal to match the current draft API and added regression coverage.",
    pullRequest: "#97",
    url: "https://github.com/Altacon-Labs/RevMarket/pull/97",
  },
] as const;
