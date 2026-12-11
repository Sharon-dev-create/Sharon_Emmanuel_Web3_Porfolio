"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Link from "next/link";
import GlassButton from "@/components/ui/GlassButton";
import GlassSocialLink from "@/components/ui/GlassSocialLink";

const links = [
  { number: "01", label: "WORK", href: "/#work" },
  { number: "02", label: "ABOUT", href: "/#about" },
  { number: "03", label: "SKILLS", href: "/#skills" },
  { number: "04", label: "EXPERIENCE", href: "/#experience" },
  { number: "05", label: "CONTACT", href: "/#contact" },
];

export default function NavOverlay({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  function keepFocusInside(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;

    const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <div
      id="nav-overlay"
      className={`fixed inset-0 z-50 bg-background flex flex-col px-page-mobile md:px-page-desktop py-5 md:py-8 overflow-y-auto transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      role="dialog"
      aria-label="Site navigation"
      aria-modal={open || undefined}
      onKeyDown={keepFocusInside}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="flex justify-between items-center w-full max-w-screen-2xl mx-auto">
        <Link
          href="/#home"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-2 md:gap-4"
        >
          <span className="material-symbols-outlined text-2xl leading-none">
            terminal
          </span>
          <span className="font-display text-lg font-medium tracking-tighter text-foreground md:text-headline-md">
            SHARON EMMANUEL
          </span>
        </Link>
        <GlassButton
          ref={closeRef}
          type="button"
          onClick={onClose}
          variant="compact"
        >
          CLOSE <span aria-hidden="true" className="text-base leading-none">×</span>
        </GlassButton>
      </div>

      <nav className="flex-grow flex flex-col justify-center max-w-screen-2xl w-full mx-auto py-6">
        <ul className="flex flex-col gap-3 md:gap-5">
          {links.map((link, i) => (
            <li
              key={link.href}
              className={`group flex items-baseline gap-6 ${
                i > 0 ? "border-t border-editorial-border pt-3 md:pt-5" : ""
              }`}
            >
              <span className="font-mono text-label text-foreground/40">
                {link.number}
              </span>
              <GlassButton
                href={link.href}
                onClick={onNavigate}
                variant="compact"
                arrow="right"
                className="font-display text-lg md:text-2xl tracking-tight"
              >
                {link.label}
              </GlassButton>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full max-w-screen-2xl mx-auto pt-8 border-t border-editorial-border">
        <div className="font-mono text-label text-muted-variant mb-4 md:mb-0">
          CONNECT
        </div>
        <div className="flex flex-wrap gap-2">
          <GlassSocialLink profile="github" />
          <GlassSocialLink profile="email" />
          <GlassSocialLink profile="linkedin" />
        </div>
      </div>
    </div>
  );
}
