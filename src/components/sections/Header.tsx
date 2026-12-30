"use client";

import React, { useEffect, useState } from "react";
import { BrandLockup } from "@/components/icons/Icons";
import { PrimaryButton } from "@/components/ui/MotionPrimitives";
import { NAV_LINKS } from "@/data/sections";

interface HeaderProps {
  onOpenPlaybook: () => void;
}

export function Header({ onOpenPlaybook }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F2F5FA]/92 backdrop-blur-md border-b border-[#0A1228]/10 shadow-[0_8px_28px_-20px_rgba(10,18,40,0.35)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="wrap flex items-center justify-between transition-[height] duration-300 h-[64px] md:h-[74px]">
        <a
          href="#top"
          aria-label="AIMPACT MOTION, back to top"
          className="inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0055FF] rounded-lg"
        >
          <BrandLockup />
        </a>

        <nav aria-label="Page" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#4B5672] hover:text-[#0A1228] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPlaybook}
            className="hidden sm:inline-flex items-center h-[42px] px-3.5 rounded-[12px] border border-[#0A1228]/15 bg-white/80 hover:bg-white text-[13px] font-semibold text-[#0A1228] transition-all cursor-pointer"
          >
            Playbook
          </button>
          <div className="hidden md:block">
            <PrimaryButton href="#skills" size="sm">
              Browse 54 Skills
            </PrimaryButton>
          </div>
          <a
            href="#skills"
            className="md:hidden inline-flex items-center h-[36px] px-3 rounded-[10px] bg-[#0055FF] text-white text-[12px] font-bold shadow-[0_4px_14px_rgba(0,85,255,0.35)]"
          >
            54 Skills
          </a>
        </div>
      </div>
    </header>
  );
}
