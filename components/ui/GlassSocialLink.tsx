import GlassButton from "./GlassButton";
import { social } from "@/data/social";

const profiles = {
  github: { label: "GitHub", href: social.github },
  linkedin: { label: "LinkedIn", href: social.linkedin },
  email: { label: "Email", href: `mailto:${social.email}` },
};

export default function GlassSocialLink({ profile }: { profile: keyof typeof profiles }) {
  const { label, href } = profiles[profile];

  return (
    <GlassButton variant="icon" href={href} external={profile !== "email"} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {profile === "github" && (
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.84.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.57 9.57 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        )}
        {profile === "linkedin" && (
          <path d="M5 8.25a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.4 10h3.2v10H3.4V10Zm5.65 0h3.07v1.4h.04c.43-.81 1.48-1.67 3.05-1.67 3.27 0 3.87 2.15 3.87 4.94V20h-3.2v-4.73c0-1.13-.02-2.59-1.58-2.59-1.58 0-1.82 1.23-1.82 2.5V20H9.05V10Z" />
        )}
        {profile === "email" && (
          <path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </GlassButton>
  );
}
