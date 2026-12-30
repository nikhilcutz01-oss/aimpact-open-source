"use client";

import React from "react";
import { AimIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { PLAYBOOK_CHAPTERS } from "@/data/showcase";
import type { SkillCategoryId } from "@/data/skills";

interface InsidePlaybookSectionProps {
  onOpenPlaybook: () => void;
  onSelectCategoryFilter: (cat: SkillCategoryId | "all") => void;
}

export function InsidePlaybookSection({
  onOpenPlaybook,
  onSelectCategoryFilter,
}: InsidePlaybookSectionProps) {
  return (
    <section id="inside" className="sec">
      <div className="wrap">
        <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
          <h2 className="h2 text-[#0A1228]">
            Everything <em>unlocked inside.</em>
          </h2>
          <p className="lede mt-3.5">
            Not a gated course. Your own open-source production studio. Copy, paste, post, and customize every file.
          </p>
        </Reveal>

        {/* Top Full-Width Dark Core Card */}
        <Reveal>
          <div className="dark-radial dark-surface rounded-[28px] p-6 sm:p-9 md:p-11 text-white grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center border border-white/10 shadow-[0_34px_70px_-34px_rgba(10,18,40,0.75)]">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#7FA6FF]">
                The core of the system
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <h3 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight leading-none text-white">
                  <b className="display-num text-[42px] sm:text-[50px] align-baseline mr-2">
                    49
                  </b>
                  ready-to-use{" "}
                  <em className="font-serif italic font-normal text-[#A7BFFF] text-[1.12em]">
                    Claude Skills
                  </em>
                </h3>
                <span className="px-3 py-1.5 rounded-xl bg-[#0055FF]/35 border border-[#7FA6FF]/45 text-[12px] font-bold text-[#E9EDFA]">
                  +5 Real Estate Skills · Free
                </span>
              </div>
              <p className="mt-4 text-[15.5px] text-[#B9C4E0] leading-relaxed max-w-[50ch]">
                One Skill for each kind of video. Pick the one you need, copy its prompt or{" "}
                <code className="font-mono text-[13px] text-[#A7BFFF]">SKILL.md</code>, and paste into Claude. You never start from a blank page.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#directory"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white text-[#0A1228] font-bold text-[14px] hover:bg-[#E7ECF5] transition-colors"
                >
                  <span>Browse all 54 Skills</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenPlaybook}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white/10 hover:bg-white/18 text-white font-semibold text-[14px] border border-white/20 transition-colors cursor-pointer"
                >
                  <AimIcon name="zoomPlus" className="w-4 h-4" />
                  <span>Open Unlocked Playbook</span>
                </button>
              </div>
            </div>

            {/* Interactive 3-Page Angled Playbook Fan */}
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={onOpenPlaybook}
                aria-label="Open unlocked Complete Skills Playbook preview"
                className="group relative w-[270px] sm:w-[340px] h-[230px] sm:h-[260px] cursor-zoom-in focus:outline-none"
              >
                {/* Left angled page */}
                <div className="absolute left-1/2 bottom-2 w-[45%] aspect-[3/4] rounded-[10px] bg-white p-2.5 text-left border border-white/70 shadow-2xl -translate-x-[102%] -rotate-[9deg] group-hover:-translate-x-[110%] group-hover:-rotate-[12deg] transition-transform duration-300">
                  <div className="h-2 w-12 rounded bg-[#0055FF] mb-2" />
                  <p className="text-[8px] font-extrabold text-[#0A1228]">CH. 3–5 INDEX</p>
                  <div className="mt-1.5 space-y-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div key={n} className="h-1.5 rounded bg-[#E7ECF5]" />
                    ))}
                  </div>
                </div>

                {/* Right angled page */}
                <div className="absolute left-1/2 bottom-2 w-[45%] aspect-[3/4] rounded-[10px] bg-white p-2.5 text-left border border-white/70 shadow-2xl translate-x-[2%] rotate-[9deg] group-hover:translate-x-[10%] group-hover:rotate-[12deg] transition-transform duration-300">
                  <div className="h-2 w-14 rounded bg-[#0A1228] mb-2" />
                  <p className="text-[8px] font-extrabold text-[#0047D6]">SKILL PROMPT</p>
                  <div className="mt-2 p-1.5 rounded bg-[#0A1228] text-[6.5px] font-mono text-[#A7BFFF]">
                    Use raw-to-edit Skill...
                  </div>
                </div>

                {/* Center Front Page */}
                <div className="absolute left-1/2 bottom-3 w-[48%] aspect-[3/4] rounded-[12px] bg-white p-3 text-left border border-white shadow-[0_26px_50px_-14px_rgba(0,0,0,0.85)] -translate-x-1/2 -translate-y-[4%] group-hover:-translate-y-[10%] transition-transform duration-300">
                  <div className="rounded-lg bg-[#0A1228] p-2 text-white mb-2">
                    <p className="display-num text-[18px] leading-none">54 Skills.</p>
                    <p className="font-serif italic text-[10px] text-[#A7BFFF]">
                      Copy. Paste. Create.
                    </p>
                  </div>
                  <p className="text-[8px] font-bold text-[#0047D6]">CHAPTER 02 · ESSENTIAL</p>
                  <div className="mt-1.5 space-y-1">
                    {["01 Make First Edit", "02 Copy Style", "04 Raw to Edit", "RE1 Depth Reel"].map((row) => (
                      <div key={row} className="text-[7px] font-semibold text-[#0A1228] truncate border-b border-[#E7ECF5] pb-0.5">
                        {row}
                      </div>
                    ))}
                  </div>
                </div>

                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0055FF] text-white text-[12px] font-bold shadow-[0_10px_24px_rgba(0,85,255,0.65)]">
                  <AimIcon name="zoomPlus" className="w-3.5 h-3.5" />
                  <span>Look inside (Unlocked)</span>
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Middle 2-Column Row: Chapter Index + Playbook Card */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-5">
          <Reveal>
            <div className="card-surface p-6 sm:p-7 h-full">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0047D6]">
                Structured Curriculum · 78 Topic Breakdowns
              </p>
              <h3 className="mt-1.5 text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#0A1228]">
                Browse by{" "}
                <em className="font-serif italic font-normal text-[#0047D6] text-[1.12em]">
                  chapter.
                </em>
              </h3>
              <p className="mt-1 text-[14px] text-[#4B5672]">
                <strong className="text-[#0A1228]">118 minutes</strong> of structured workflows across 8 chapters + 2 bonus sets. Click any chapter to filter the directory:
              </p>

              <ul className="mt-5 divide-y divide-[#0A1228]/8">
                {PLAYBOOK_CHAPTERS.map((row) => (
                  <li key={row.chapter}>
                    {row.categoryId ? (
                      <a
                        href="#directory"
                        onClick={() =>
                          onSelectCategoryFilter(row.categoryId as SkillCategoryId)
                        }
                        className="py-2.5 flex items-center justify-between gap-3 text-[13.5px] hover:text-[#0055FF] transition-colors group"
                      >
                        <span className="font-semibold text-[#0A1228] group-hover:text-[#0055FF]">
                          {row.chapter}
                        </span>
                        <span className="text-[12px] text-[#5A6582] shrink-0">
                          {row.count} →
                        </span>
                      </a>
                    ) : (
                      <div className="py-2.5 flex items-center justify-between gap-3 text-[13.5px]">
                        <span className="font-semibold text-[#0A1228]">{row.chapter}</span>
                        <span className="text-[12px] text-[#5A6582] shrink-0">{row.count}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card-surface p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  onClick={onOpenPlaybook}
                  className="w-full p-4 rounded-[18px] bg-[#F1F4FA] border border-[#0A1228]/10 text-left hover:border-[#0055FF]/40 transition-colors cursor-pointer group"
                >
                  <div className="rounded-xl bg-[#0A1228] p-4 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#7FA6FF]">
                        Interactive Playbook
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-[#0055FF] px-2.5 py-0.5 rounded-full">
                        <AimIcon name="zoomPlus" className="w-3 h-3" />
                        <span>View 4 pages</span>
                      </span>
                    </div>
                    <p className="mt-2.5 display-num text-[32px] leading-none text-white">
                      54 Skills.
                    </p>
                    <p className="font-serif italic text-[17px] text-[#A7BFFF]">
                      Copy. Paste. Create.
                    </p>
                  </div>
                </button>

                <p className="mt-5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#0047D6]">
                  Your copy-paste guide
                </p>
                <h3 className="mt-1 text-[22px] font-extrabold text-[#0A1228] tracking-tight">
                  The Complete Skills Playbook
                </h3>
                <p className="mt-2 text-[14.5px] text-[#4B5672] leading-relaxed">
                  All 54 Skills by chapter, with lesson metadata, input expectations, and a one-click starting prompt for every Skill — 100% unlocked inside the viewer.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenPlaybook}
                className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#0047D6] hover:text-[#0055FF] cursor-pointer"
              >
                <span>Look inside Playbook (Unlocked)</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Bottom 3 Bonus Libraries */}
        <div className="mt-10">
          <p className="text-center text-[18px] font-bold text-[#0A1228] mb-5">
            Plus three bonus libraries.{" "}
            <em className="font-serif italic font-normal text-[#0047D6] text-[1.15em]">
              All unlocked.
            </em>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: "layers" as const,
                title: "Exclusive Bonus Claude Skills",
                body: "Skills 37–49 covering Vox explainers, AI UGC, static ads, carousels, and pre-publish QA checks — ready to copy.",
              },
              {
                icon: "filmstrip" as const,
                title: "Real Estate Skill Pack (RE1–RE5)",
                body: "Depth reels, luxury villa tours, MLS photo animations, map/floor-plan reveals, and brokerage kits included in full.",
              },
              {
                icon: "waveform" as const,
                title: "Audio & Sound Design Cues",
                body: "Built-in loudness targets (-14 LUFS), whoosh/hit timing triggers, and dialogue-bed mix instructions in every SKILL.md.",
              },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 0.05}>
                <article className="card-surface p-6 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-[12px] bg-[#0A1228] text-white flex items-center justify-center">
                      <AimIcon name={b.icon} className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0055FF]/10 text-[#0047D6]">
                      Unlocked
                    </span>
                  </div>
                  <h4 className="text-[16.5px] font-bold text-[#0A1228]">{b.title}</h4>
                  <p className="mt-2 text-[14px] text-[#4B5672] leading-relaxed">{b.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-[13.5px] text-[#4B5672] max-w-[74ch] mx-auto">
            <strong className="text-[#0A1228]">Also inside:</strong> editable{" "}
            <code className="font-mono text-[12px] px-1.5 py-0.5 rounded bg-white border border-[#0A1228]/10">
              src/data/skills.ts
            </code>{" "}
            registry · clean MIT components · zero tracking scripts · instant JSON & Markdown export.
          </p>
        </div>
      </div>
    </section>
  );
}
