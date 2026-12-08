import { social } from "@/data/social";
import ArrowLink from "@/components/ui/ArrowLink";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-page-mobile md:px-page-desktop pt-10 md:pt-14 pb-14 md:pb-16">
      <div className="grid grid-cols-1 gap-8">
        <div className="max-w-6xl">
          <div className="mb-5 flex items-center gap-3">
            <Eyebrow>SOLIDITY · REACT · NEXT.JS</Eyebrow>
            <span className="hidden h-px w-12 bg-accent-green sm:block" />
            <span className="hidden font-mono text-label uppercase text-muted-variant sm:inline">SOLIDITY / TYPESCRIPT / DEFI</span>
          </div>
          <p className="mb-3 font-mono text-label uppercase tracking-[0.16em] text-muted-variant">SHARON EMMANUEL</p>
          <h1 className="max-w-6xl font-display text-[clamp(2.7rem,8vw,8rem)] leading-[0.92] tracking-[-0.07em]">
            Solidity &amp; <span className="text-accent-green">Web3 Frontend Engineer.</span>
          </h1>
          <p className="mt-4 font-mono text-label uppercase tracking-[0.14em] text-muted-variant">
            SMART CONTRACTS · WALLET INTEGRATION · WEB3
          </p>
          <p className="mt-6 max-w-xl font-body text-body-lg text-foreground/75">
            I build and test Solidity smart contracts and turn them into wallet-connected React and Next.js apps. My work spans cross-chain credit, on-chain payments, and the transaction flows people use to interact with them.
          </p>
          <p className="mt-4 font-mono text-label text-muted-variant">Based in Nigeria · Open to remote roles and short contracts.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ArrowLink href="#work" className="border-foreground bg-foreground px-5 py-4 text-background hover:bg-accent-green hover:border-accent-green">VIEW SELECTED WORK</ArrowLink>
            <ArrowLink href="/Sharon_Emmanuel_Resume.pdf" className="border-editorial-border px-5 py-4" download>DOWNLOAD CV</ArrowLink>
            <ArrowLink href={`mailto:${social.email}`} className="border-editorial-border px-5 py-4">EMAIL ME</ArrowLink>
          </div>
          <div className="mt-4 flex flex-wrap gap-5 font-mono text-label uppercase text-muted">
            <a href={social.github} target="_blank" rel="noreferrer" className="link-underline">GitHub ↗</a>
            <a href={social.linkedin} target="_blank" rel="noreferrer" className="link-underline">LinkedIn ↗</a>
            <a href={`mailto:${social.email}`} className="link-underline">Email ↗</a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 mt-12 md:grid-cols-12 md:gap-gutter md:mt-14 pt-6 md:pt-7 border-t border-editorial-border">
        <div className="md:col-start-2 md:col-span-3">
          <Eyebrow>LOCATION</Eyebrow>
          <p className="font-mono text-label mt-2 uppercase">Nigeria</p>
        </div>
        <div className="md:col-span-3">
          <Eyebrow>STACK</Eyebrow>
          <p className="font-mono text-label mt-2">
            SOLIDITY / REACT / NEXT.JS
          </p>
        </div>
        <div className="md:col-span-4 text-left md:text-right">
          <Eyebrow>STATUS</Eyebrow>
          <p className="font-mono text-label mt-2 flex items-center gap-2 md:justify-end">
            <span className="w-2 h-2 bg-status rounded-full block" />
            OPEN TO REMOTE ROLES &amp; SHORT CONTRACTS
          </p>
        </div>
      </div>
    </section>
  );
}
