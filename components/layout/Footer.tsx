import GlassButton from "@/components/ui/GlassButton";
import GlassSocialLink from "@/components/ui/GlassSocialLink";
import { social } from "@/data/social";

export default function Footer() {
  return (
    <footer className="w-full border-t border-editorial-border mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-page-mobile md:px-page-desktop py-12 max-w-screen-2xl mx-auto gap-element">
        <div className="font-mono text-label uppercase tracking-widest text-foreground">
          © 2026 {social.name.toUpperCase()} / BLOCKCHAIN &amp; INTEGRATION ENGINEER
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <GlassSocialLink profile="github" />
          <GlassButton href="/#faq" variant="compact">FAQ</GlassButton>
          <GlassSocialLink profile="email" />
          <GlassSocialLink profile="linkedin" />
        </div>
      </div>
    </footer>
  );
}
