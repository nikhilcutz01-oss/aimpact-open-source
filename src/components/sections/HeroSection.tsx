"use client";

import React from "react";
import { motion } from "framer-motion";
import { PrimaryButton } from "@/components/ui/MotionPrimitives";
import { CopyButton } from "@/components/ui/CopyButton";
import { ReelPreview } from "@/components/ui/ReelPreview";
import { HERO_MARQUEE_CELLS } from "@/data/showcase";

interface HeroSectionProps {
  onSelectSkillByNumber: (skillNumber: string) => void;
  onOpenPlaybook: () => void;
}

const STARTER_PROMPT =
  "Use the raw-to-edit Skill. Edit raw.mp4 into a finished short: cut every pause and mistake, word-by-word captions, smooth zooms. Show me the first 5 seconds first.";

export function HeroSection({
  onSelectSkillByNumber,
  onOpenPlaybook,
}: HeroSectionProps) {
  return (
    <section id="top" className="hero-glow pt-8 md:pt-12 pb-6 overflow-hidden">
      <div className="wrap flex flex-col items-center text-center">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0047D6]/25 shadow-[0_6px_24px_-12px_rgba(0,85,255,0.35)] mb-6"
        >
          <span
            className="w-2 h-2 rounded-full bg-[#0055FF] shadow-[0_0_10px_2px_rgba(0,85,255,0.8)] shrink-0"
            aria-hidden="true"
          />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0A1228]">
            54 open-source Claude Skills
            <span className="hidden sm:inline"> · Copy. Paste. Create.</span>
          </span>
        </motion.div>

        {/* Main Hero H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.2, 0.8, 0.2, 1] }}
          className="h1 max-w-[16ch] text-[#0A1228]"
        >
          Turn Claude into{" "}
          <em className="block sm:inline">your own creative empire</em>
        </motion.h1>

        {/* Lede */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          className="lede max-w-[44ch] mt-5"
        >
          Pick a style. Paste a prompt.{" "}
          <strong className="font-semibold text-[#0A1228]">
            Get a finished video.
          </strong>{" "}
          No timeline. No paywall. 100% open source.
        </motion.p>

        {/* Primary Unlocked CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <PrimaryButton href="#skills" size="lg">
            Explore All 54 Skills
          </PrimaryButton>
          <CopyButton
            text={STARTER_PROMPT}
            label="Copy Starter Prompt"
            copiedLabel="Starter Copied!"
            variant="light"
            size="md"
            className="!h-[54px] md:!h-[68px] !px-6 !rounded-[18px] !text-[15px] !bg-white !border-[#0A1228]/15 shadow-[0_12px_28px_-16px_rgba(10,18,40,0.28)]"
          />
          <button
            type="button"
            onClick={onOpenPlaybook}
            className="inline-flex items-center justify-center h-[54px] md:h-[68px] px-5 rounded-[18px] bg-white/75 hover:bg-white border border-[#0A1228]/15 text-[14px] font-semibold text-[#0A1228] transition-all cursor-pointer"
          >
            Open Playbook (Unlocked)
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="fine mt-3.5"
        >
          100% unlocked · Zero tracking scripts · Zero login gates · MIT open-source templates
        </motion.p>
      </div>

      {/* 18-Card Infinite 9:16 Video Style Marquee */}
      <div
        className="relative mt-11 md:mt-14 marquee-wrap overflow-hidden"
        role="group"
        aria-label="Interactive previews of all 18 video reel styles — click any card to jump to its Skill"
      >
        {/* Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-28 z-30"
          style={{
            background: "linear-gradient(90deg, #F2F5FA 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-28 z-30"
          style={{
            background: "linear-gradient(270deg, #F2F5FA 0%, transparent 100%)",
          }}
        />

        <div
          className="marquee-track gap-3.5 px-2"
          style={
            {
              "--dur": "130s",
              "--dur-m": "92s",
            } as React.CSSProperties
          }
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex gap-3.5 shrink-0" aria-hidden={dup === 1}>
              {HERO_MARQUEE_CELLS.map((cell) => (
                <button
                  key={`${dup}-${cell.id}`}
                  type="button"
                  onClick={() => onSelectSkillByNumber(cell.skillNumber)}
                  title={`Open Skill ${cell.skillNumber}: ${cell.tag}`}
                  className="group relative w-[174px] sm:w-[205px] md:w-[244px] h-[308px] sm:h-[364px] md:h-[432px] rounded-[20px] overflow-hidden border border-[#0A1228]/15 shadow-[0_22px_48px_-28px_rgba(10,18,40,0.5)] shrink-0 cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 text-left"
                >
                  <ReelPreview
                    theme={cell.theme}
                    headline={cell.headline}
                    subtext={cell.subtext}
                    tag={cell.tag}
                  />
                  <span className="absolute top-3 right-3 z-20 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0055FF] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    Skill {cell.skillNumber}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
