"use client";

import { useEffect, useRef, useState } from "react";
import NavOverlay from "./NavOverlay";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import GlassButton from "@/components/ui/GlassButton";

export default function Header() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function dismissMenu() {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dismissMenu();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="w-full sticky top-0 z-40 bg-background border-b border-editorial-border">
        <div className="flex justify-between items-center gap-2 w-full px-page-mobile md:px-page-desktop py-4 max-w-screen-2xl mx-auto">
          <Link
            href="/#home"
            className="flex min-w-0 items-center gap-2 sm:gap-3 transition-opacity duration-300 hover:opacity-70"
          >
            <span className="material-symbols-outlined text-2xl leading-none max-[380px]:hidden">
              terminal
            </span>
            <span className="font-display text-lg font-medium tracking-[-0.045em] text-foreground max-[380px]:text-sm md:text-xl">
              SHARON EMMANUEL
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <GlassButton
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="nav-overlay"
              variant="compact"
            >
              MENU
            </GlassButton>
          </div>
        </div>
      </header>
      <NavOverlay open={open} onClose={dismissMenu} onNavigate={() => setOpen(false)} />
    </>
  );
}
