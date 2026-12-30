"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AimIcon } from "@/components/icons/Icons";
import { CopyButton } from "@/components/ui/CopyButton";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { ReelPreview } from "@/components/ui/ReelPreview";
import {
  DOUBTS_CHECKS,
  FUTURE_COMPARISON,
  HARD_OBJECTIONS,
  OPEN_SOURCE_WHY_CARDS,
  STACK_VALUE_ITEMS,
} from "@/data/sections";
import { ALL_SKILLS } from "@/data/skills";

export function TrustAndStackSections() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const allPromptsJson = useMemo(
    () =>
      JSON.stringify(
        ALL_SKILLS.map((s) => ({
          number: s.number,
          slug: s.slug,
          title: s.title,
          category: s.categoryLabel,
          prompt: s.prompt,
        })),
        null,
        2
      ),
    []
  );

  const allMarkdownBundle = useMemo(
    () => ALL_SKILLS.map((s) => s.skillMarkdown).join("\n\n---\n\n"),
    []
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 6).toFixed(2)), ry: Number((x * 8).toFixed(2)) });
  };

  return (
    <>
      {/* #checks (#E7ECF5 band) */}
      <section id="checks" className="sec band-alt">
        <div className="wrap">
          <Reveal className="text-center max-w-[36ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Four doubts. <em>Four short answers.</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[940px] mx-auto">
            {DOUBTS_CHECKS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.05}>
                <article className="card-surface p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-[13px] bg-[#0A1228] text-white flex items-center justify-center mb-4">
                      <AimIcon name={card.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="text-[18px] font-bold text-[#0A1228]">{card.title}</h3>
                    <p className="mt-2 text-[14.5px] text-[#4B5672] leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                  {card.pill && (
                    <div className="mt-5 pt-3 border-t border-[#0A1228]/8">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-bold text-[#0047D6] bg-[#0055FF]/6 border border-[#0047D6]/25">
                        <AimIcon name="checkCircle" className="w-3.5 h-3.5" />
                        <span>{card.pill}</span>
                      </span>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <PrimaryButton href="#skills">Explore All 54 Skills</PrimaryButton>
          </div>
        </div>
      </section>

      {/* #open-source (Adapted cleanly from #why49) */}
      <section id="open-source" className="sec tight">
        <div className="wrap">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Why is all of this <em>100% open source?</em>
            </h2>
            <p className="lede mt-3.5">
              Creative tools shouldn’t be locked behind paywalls. Full code ownership. Zero gatekeeping.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-[1060px] mx-auto">
            {OPEN_SOURCE_WHY_CARDS.map((card, i) => (
              <Reveal key={card.num} delay={i * 0.06}>
                <article className="card-surface p-6 h-full">
                  <span className="display-num text-[32px] leading-none text-[#0055FF]">
                    {card.num}
                  </span>
                  <h3 className="mt-3 text-[18px] font-bold text-[#0A1228]">{card.title}</h3>
                  <p className="mt-2 text-[14.5px] text-[#4B5672] leading-relaxed">
                    {card.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 3-Segment Comparison Bar */}
          <Reveal className="mt-6">
            <div className="max-w-[1060px] mx-auto grid grid-cols-1 md:grid-cols-3 rounded-[20px] overflow-hidden border border-[#0A1228]/12 bg-white shadow-sm">
              <div className="p-5 flex items-center justify-between border-b md:border-b-0 md:border-r border-[#0A1228]/10">
                <span className="text-[14px] font-medium text-[#4B5672]">
                  One freelance edit
                </span>
                <strong className="display-num text-[24px] text-[#0A1228]">$20–$500</strong>
              </div>
              <div className="p-5 flex items-center justify-between border-b md:border-b-0 md:border-r border-[#0A1228]/10">
                <span className="text-[14px] font-medium text-[#4B5672]">
                  Self-paced editing course
                </span>
                <strong className="display-num text-[24px] text-[#0A1228]">from $97</strong>
              </div>
              <div className="p-5 flex items-center justify-between bg-[#0A1228] text-white">
                <span className="text-[14px] font-bold text-[#A7BFFF]">
                  AIMPACT MOTION OSS
                </span>
                <strong className="display-num text-[24px] text-white">$0 · MIT</strong>
              </div>
            </div>
          </Reveal>

          <p className="fine text-center mt-4 max-w-[66ch] mx-auto">
            Every Skill, Playbook page, component, and data file is unlocked inside this repository under the MIT License.
          </p>
        </div>
      </section>

      {/* #stack (Unlocked 3D Mockup + Comparison Receipt + Instant Export Card) */}
      <section id="stack" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[42ch] mx-auto mb-11">
            <h2 className="h2 text-[#0A1228]">
              The whole studio. <em>Zero paywall.</em> Your first reel tonight.
            </h2>
            <p className="lede mt-3.5">
              54 unlocked Claude Skills instead of $598 in separate tools. Copy, paste, and customize the full codebase freely.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-14 items-center max-w-[1120px] mx-auto">
            {/* Left 3D Mockup Stack with interactive mouse tilt */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="relative aspect-[1/1.02] max-w-[480px] w-full mx-auto select-none"
              style={{ perspective: "1400px" }}
            >
              <div
                className="relative w-full h-full transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Angled Laptop */}
                <div
                  className="absolute left-0 top-[8%] w-[84%] rounded-[14px] p-2 border border-[#D6E2FF]/35 shadow-[-28px_36px_72px_-20px_rgba(10,18,40,0.85),0_0_80px_-20px_rgba(0,85,255,0.45)]"
                  style={{
                    background: "linear-gradient(180deg, #232B45 0%, #0C1124 100%)",
                    transform: "rotateY(14deg) rotateX(5deg) rotateZ(-1deg)",
                  }}
                >
                  <div className="aspect-[16/10] rounded-[9px] overflow-hidden relative bg-[#060B1E]">
                    <Image
                      src="/images/studio-cover.jpg"
                      alt="AIMPACT MOTION Open-Source Studio"
                      fill
                      sizes="480px"
                      className="object-cover opacity-90"
                    />
                    <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-[#060B1E] via-transparent to-transparent">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7FA6FF]">
                        OPEN-SOURCE STUDIO
                      </span>
                      <p className="text-[18px] font-extrabold text-white leading-tight">
                        54 Claude Skills · Unlocked
                      </p>
                    </div>
                  </div>
                </div>

                {/* Angled Playbook Booklet */}
                <div
                  className="absolute right-[2%] top-[28%] w-[35%] aspect-[360/430] rounded-[8px] bg-white p-3 border border-white/80 shadow-[24px_28px_56px_-14px_rgba(10,18,40,0.85)]"
                  style={{
                    transform: "rotateY(-18deg) rotateX(3deg) rotateZ(3deg)",
                  }}
                >
                  <div className="rounded-md bg-[#0A1228] p-2 text-white mb-2">
                    <p className="display-num text-[16px] leading-none">54 Skills.</p>
                    <p className="font-serif italic text-[9px] text-[#A7BFFF]">Playbook</p>
                  </div>
                  <div className="space-y-1.5">
                    {["01 First Edit", "04 Raw to Edit", "15 AI Depth", "RE1 Villa"].map((r) => (
                      <div key={r} className="text-[8px] font-bold text-[#0A1228] border-b border-[#E7ECF5] pb-1">
                        {r}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Angled Mobile Preview Phone */}
                <div
                  className="absolute left-[8%] bottom-0 w-[29%] aspect-[9/18.2] rounded-[24px] p-1.5 border border-[#D6E2FF]/30 shadow-[-20px_30px_60px_-16px_rgba(10,18,40,0.95)]"
                  style={{
                    background: "linear-gradient(160deg, #39425F 0%, #0B1022 100%)",
                    transform: "rotateY(18deg) rotateZ(-5deg)",
                  }}
                >
                  <div className="w-full h-full rounded-[19px] overflow-hidden">
                    <ReelPreview
                      theme="talking-head"
                      headline="1 PROMPT"
                      subtext="Unlocked"
                      compact
                    />
                  </div>
                </div>

                {/* 3 Dark Frosted Floating Chips */}
                <div className="absolute top-[2%] right-[6%] px-3.5 py-2 rounded-[14px] bg-[#090E20]/85 border border-white/20 backdrop-blur-md text-white text-[12px] font-semibold shadow-xl">
                  <b className="text-[#7FA6FF]">54</b> Claude Skills
                </div>
                <div className="absolute left-[38%] bottom-[16%] px-3.5 py-2 rounded-[14px] bg-[#090E20]/85 border border-white/20 backdrop-blur-md text-white text-[12px] font-semibold shadow-xl">
                  <b className="text-[#7FA6FF]">3</b> bonus packs
                </div>
                <div className="absolute right-[2%] bottom-[4%] px-3.5 py-2 rounded-[14px] bg-[#090E20]/85 border border-white/20 backdrop-blur-md text-white text-[12px] font-semibold shadow-xl">
                  Zero tracking
                </div>
              </div>
            </div>

            {/* Right Stack: White Receipt + Down Arrow + Dark Unlocked Box */}
            <div className="max-w-[500px] w-full mx-auto">
              {/* White Comparison Receipt */}
              <div className="card-surface p-6 sm:p-7 rounded-b-[16px]">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5A6582] mb-4">
                  Typical commercial pricing vs. open source
                </p>

                <ul className="divide-y divide-[#0A1228]/10">
                  {STACK_VALUE_ITEMS.map((item) => (
                    <li key={item.title} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-[11px] bg-[#0A1228] text-white flex items-center justify-center shrink-0">
                          <AimIcon name={item.icon} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-bold text-[#0A1228]">{item.title}</p>
                          <p className="text-[12px] text-[#5A6582] truncate">{item.subtitle}</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0F9D58]/10 text-[#0F9D58] shrink-0">
                        {item.refValue}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-[#0A1228]/12 flex items-baseline justify-between">
                  <span className="text-[14.5px] font-bold text-[#0A1228]">
                    Separate commercial cost
                  </span>
                  <div className="relative inline-block">
                    <span className="display-num text-[34px] text-[#7A849E]">$598</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-[-4px] top-1/2 h-[3px] bg-[#FF5A5F] -rotate-[12deg] rounded-full"
                    />
                  </div>
                </div>
                <p className="text-right font-serif italic text-[20px] text-[#0047D6] mt-0.5">
                  Unlocked here for $0 (MIT).
                </p>
              </div>

              {/* Blue Connector Arrow */}
              <div className="relative z-10 flex justify-center -my-5">
                <span className="w-11 h-11 rounded-full bg-[#0055FF] text-white border-4 border-[#F2F5FA] flex items-center justify-center shadow-[0_8px_20px_rgba(0,85,255,0.45)]">
                  <AimIcon name="downArrow" className="w-5 h-5" />
                </span>
              </div>

              {/* Dark Unlocked Action Card */}
              <div
                className="dark-radial dark-surface rounded-[24px] p-6 sm:p-8 pt-9 text-white border border-white/10"
                style={{
                  boxShadow:
                    "0 0 0 7px rgba(0,85,255,0.16), 0 44px 90px -34px rgba(10,18,40,0.75)",
                }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7FA6FF]">
                  100% Unlocked Open-Source Access
                </p>
                <div className="mt-2 flex items-center gap-4">
                  <span className="display-num text-[58px] leading-none text-white">
                    $0
                  </span>
                  <div className="text-[13px] text-[#B9C4E0] leading-snug">
                    <strong className="block text-white font-bold text-[15px]">
                      MIT License · Open Source
                    </strong>
                    All 49 core Skills + 5 Real Estate Skills, Playbook & code.
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <PrimaryButton href="#directory" size="lg" className="w-full">
                    Browse & Copy All 54 Skills
                  </PrimaryButton>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <CopyButton
                      text={allPromptsJson}
                      label="Copy All JSON Prompts"
                      copiedLabel="JSON Copied!"
                      variant="ghost"
                      size="md"
                      className="w-full !h-11"
                    />
                    <CopyButton
                      text={allMarkdownBundle}
                      label="Copy All SKILL.md"
                      copiedLabel="Bundle Copied!"
                      variant="ghost"
                      size="md"
                      className="w-full !h-11"
                    />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-[#B9C4E0]">
                  <span className="inline-flex items-center gap-1.5">
                    <AimIcon name="shield" className="w-3.5 h-3.5 text-[#7FA6FF]" />
                    Zero paywalls
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <AimIcon name="bolt" className="w-3.5 h-3.5 text-[#7FA6FF]" />
                    Instant copy-paste
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <AimIcon name="lock" className="w-3.5 h-3.5 text-[#7FA6FF]" />
                    Zero tracking
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #hard (4x2 Objections Grid) */}
      <section id="hard" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Nothing should stand between you{" "}
              <em>and your biggest ideas.</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {HARD_OBJECTIONS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.03}>
                <article className="card-surface p-5 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-[12px] bg-[#0A1228] text-white flex items-center justify-center mb-4">
                      <AimIcon name={card.icon} className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-[15.5px] font-bold text-[#0A1228] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-[#4B5672] leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                  {card.pill && (
                    <div className="mt-4 pt-3 border-t border-[#0A1228]/8">
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0047D6]">
                        <AimIcon name="checkCircle" className="w-3.5 h-3.5" />
                        <span>{card.pill}</span>
                      </span>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <PrimaryButton href="#skills">Explore All 54 Skills</PrimaryButton>
          </div>
        </div>
      </section>

      {/* #future (Version 1 vs Version 2) */}
      <section id="future" className="sec tight">
        <div className="wrap">
          <Reveal className="text-center max-w-[38ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Six months from now, <em>which version of you is there?</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[980px] mx-auto">
            {/* Version One (Light Muted) */}
            <Reveal>
              <article className="card-surface p-7 h-full flex flex-col justify-between">
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#5A6582]">
                    {FUTURE_COMPARISON.v1.label}
                  </p>
                  <h3 className="mt-2 text-[26px] font-extrabold text-[#4B5672]">
                    {FUTURE_COMPARISON.v1.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {FUTURE_COMPARISON.v1.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] text-[#5A6582]">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-[#9AA5BF] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-6 pt-4 border-t border-[#0A1228]/10 text-[14px] font-semibold text-[#5A6582]">
                  {FUTURE_COMPARISON.v1.closing}
                </p>
              </article>
            </Reveal>

            {/* Version Two (Dark Cobalt Gradient) */}
            <Reveal delay={0.07}>
              <article
                className="rounded-[22px] p-7 text-white h-full flex flex-col justify-between border border-[#7FA6FF]/35 shadow-[0_28px_60px_-30px_rgba(10,18,40,0.75)]"
                style={{
                  background: "linear-gradient(160deg, #12225A 0%, #0A1228 72%)",
                }}
              >
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#7FA6FF]">
                    {FUTURE_COMPARISON.v2.label}
                  </p>
                  <h3 className="mt-2 text-[26px] font-extrabold text-white">
                    {FUTURE_COMPARISON.v2.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {FUTURE_COMPARISON.v2.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] text-[#E9EDFA]">
                        <span className="mt-1 text-[#2B74FF] shrink-0">
                          <AimIcon name="checkCircle" className="w-4 h-4" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-6 pt-4 border-t border-white/15 text-[14px] font-semibold text-[#A7BFFF]">
                  {FUTURE_COMPARISON.v2.closing}
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal className="mt-9 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228] max-w-[44ch]">
              Six months will pass either way.{" "}
              <span className="it">
                You can’t control every outcome. You can control whether you start.
              </span>
            </p>
            <div className="mt-6">
              <PrimaryButton href="#skills">Start Copy-Pasting Now</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
