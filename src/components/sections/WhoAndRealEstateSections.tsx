"use client";

import React from "react";
import { AimIcon } from "@/components/icons/Icons";
import { CopyButton } from "@/components/ui/CopyButton";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { ReelPreview } from "@/components/ui/ReelPreview";
import { REAL_ESTATE_CHECKLIST } from "@/data/sections";
import { ALSO_FOR_TAGS, WHO_MARQUEE_CARDS, type WhoCard } from "@/data/showcase";
import { ALL_SKILLS } from "@/data/skills";

interface WhoAndRealEstateSectionsProps {
  onSelectSkillByNumber: (skillNumber: string) => void;
}

function FloatingHudPill({
  label,
  anim,
}: {
  label: string;
  anim: WhoCard["pillAnim"];
}) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060B1E]/85 border border-white/20 backdrop-blur-md text-white text-[11.5px] font-semibold shadow-lg">
      {anim === "lines" && (
        <span className="flex flex-col gap-0.5 w-3.5">
          <span className="h-[2px] w-full bg-[#2B74FF] rounded-full origin-left" style={{ animation: "fxl 2.2s infinite" }} />
          <span className="h-[2px] w-3/4 bg-[#A7BFFF] rounded-full origin-left" style={{ animation: "fxl 2.2s 0.4s infinite" }} />
        </span>
      )}
      {anim === "spark" && (
        <span className="text-[#7FA6FF]" style={{ animation: "fxs 2.4s ease-in-out infinite" }}>
          <AimIcon name="spark" className="w-3.5 h-3.5" />
        </span>
      )}
      {anim === "timeline" && (
        <span className="w-6 h-2 rounded-full bg-white/15 overflow-hidden relative">
          <span className="block w-2.5 h-full bg-[#2B74FF] rounded-full" style={{ animation: "fxt 1.8s alternate infinite ease-in-out" }} />
        </span>
      )}
      {anim === "chart" && (
        <span className="flex items-end gap-[2px] h-3">
          {[0.6, 1, 0.75].map((h, i) => (
            <span
              key={i}
              className="w-[3px] h-3 bg-[#7FA6FF] rounded-full origin-bottom"
              style={
                {
                  "--to": h,
                  animation: `fxc 2s ${i * 0.25}s infinite`,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      )}
      {anim === "wave" && (
        <span className="flex items-center gap-[2px] h-3">
          {[0.5, 1, 0.7, 0.9].map((_, i) => (
            <span
              key={i}
              className="w-[2.5px] h-3 bg-[#2B74FF] rounded-full"
              style={{ animation: `fxw 1.2s ${i * 0.15}s infinite` }}
            />
          ))}
        </span>
      )}
      {anim === "rec" && (
        <span
          className="w-2.5 h-2.5 rounded-full bg-[#FF4D57]"
          style={{ animation: "fxr 1.4s infinite" }}
        />
      )}
      <span>{label}</span>
    </div>
  );
}

export function WhoAndRealEstateSections({
  onSelectSkillByNumber,
}: WhoAndRealEstateSectionsProps) {
  const realEstateSkills = ALL_SKILLS.filter(
    (s) => s.categoryId === "bonus-real-estate"
  );

  return (
    <>
      {/* #who */}
      <section id="who" className="sec tight overflow-hidden">
        <div className="wrap">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Whatever you’re building, <em>being seen gets you there first.</em>
            </h2>
            <p className="lede mt-3.5">
              If you have something to share, sell or build, this is the studio behind your content.
            </p>
          </Reveal>
        </div>

        {/* Continuous 6-card audience marquee */}
        <div className="relative marquee-wrap overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-24 z-20"
            style={{ background: "linear-gradient(90deg, #F2F5FA 0%, transparent 100%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-24 z-20"
            style={{ background: "linear-gradient(270deg, #F2F5FA 0%, transparent 100%)" }}
          />

          <div
            className="marquee-track gap-4 px-2"
            style={{ "--dur": "64s", "--dur-m": "46s" } as React.CSSProperties}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-4 shrink-0" aria-hidden={dup === 1}>
                {WHO_MARQUEE_CARDS.map((card, i) => (
                  <button
                    key={`${dup}-${card.id}`}
                    type="button"
                    onClick={() => onSelectSkillByNumber(card.skillNumber)}
                    className="w-[240px] sm:w-[270px] rounded-[22px] bg-white border border-[#0A1228]/11 shadow-[0_22px_50px_-34px_rgba(10,18,40,0.4)] overflow-hidden text-left shrink-0 cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative h-[165px] sm:h-[185px] overflow-hidden">
                      <ReelPreview
                        theme={i % 2 === 0 ? "ai-depth" : "saas-dark"}
                        headline={card.title}
                        subtext={card.pillLabel}
                        compact
                      />
                      <div className="absolute top-3 left-3 z-20">
                        <FloatingHudPill label={card.pillLabel} anim={card.pillAnim} />
                      </div>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="text-[16px] font-bold text-[#0A1228]">{card.title}</h3>
                      <p className="mt-1.5 text-[13.5px] text-[#4B5672] leading-snug">
                        {card.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="wrap">
          <p className="mt-7 text-center text-[13.5px] text-[#5A6582] max-w-[68ch] mx-auto">
            <strong className="text-[#0A1228] font-semibold">Also for:</strong>{" "}
            {ALSO_FOR_TAGS.join(" · ")}
          </p>

          <Reveal className="mt-8 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228]">
              Different goals. Different industries.{" "}
              <span className="it">One system.</span>
            </p>
            <div className="mt-5">
              <PrimaryButton href="#skills">Browse All 54 Skills</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* #realestate */}
      <section id="realestate" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[42ch] mx-auto mb-9">
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#0047D6] mb-2.5">
              For real estate professionals
            </p>
            <h2 className="h2 text-[#0A1228]">
              Stop posting listings.{" "}
              <em>Become the agent everyone already knows.</em>
            </h2>
            <p className="lede mt-3.5">
              Buyers and sellers call the agent they already recognize. Be the one whose listings look like magazine spreads.
            </p>
            <p className="kicker mt-5 text-[#0A1228]">
              Phone footage doesn’t do that. Generic posts don’t do that.{" "}
              <span className="it">Cinematic content does.</span>
            </p>
          </Reveal>

          <p className="text-center text-[15px] font-bold text-[#0A1228] mb-4">
            Create content that looks like a premium campaign
          </p>

          {/* 4x2 Checklist Pills */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 max-w-[1060px] mx-auto mb-10">
            {REAL_ESTATE_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 px-4 py-3 rounded-[14px] bg-white border border-[#0A1228]/10 text-[13.5px] font-semibold text-[#0A1228]"
              >
                <span className="text-[#0055FF] shrink-0">
                  <AimIcon name="checkCircle" className="w-4 h-4" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Dark Navy Real Estate Bonus Card (100% Unlocked RE1-RE5) */}
          <Reveal>
            <div className="dark-radial dark-surface rounded-[28px] p-6 sm:p-8 md:p-10 text-white grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-8 items-center shadow-[0_34px_70px_-34px_rgba(10,18,40,0.75)] border border-white/10">
              <div className="mx-auto lg:mx-0 w-[230px] sm:w-[270px] lg:w-full aspect-[9/16] rounded-[20px] overflow-hidden border border-white/15 shadow-2xl">
                <ReelPreview
                  theme="real-estate"
                  headline="$4.8M HILLSIDE"
                  subtext="Agent depth mask + animated map pins"
                  tag="Made with RE1"
                />
              </div>

              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#7FA6FF]">
                  Bonus · Unlocked & Open Source
                </p>
                <h3 className="mt-2 text-[28px] sm:text-[34px] font-extrabold tracking-tight text-white">
                  +5 Real Estate{" "}
                  <em className="font-serif italic font-normal text-[#A7BFFF] text-[1.12em]">
                    Skills
                  </em>
                </h3>
                <p className="mt-2 text-[15.5px] text-[#B9C4E0] max-w-[54ch]">
                  Five Skills built specifically for listings, agents and agencies. Copy any prompt below, add your clips or photos, and post.
                </p>

                <ol className="mt-6 space-y-2.5">
                  {realEstateSkills.map((skill) => (
                    <li
                      key={skill.id}
                      className="rounded-[16px] bg-white/[0.06] border border-[#A7BFFF]/20 p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="px-2.5 py-1 rounded-lg bg-[#0055FF] text-white text-[12px] font-extrabold shrink-0">
                          {skill.number}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-bold text-white leading-snug">
                            {skill.title.split("—")[0].trim()}
                          </p>
                          <p className="text-[12.5px] text-[#B9C4E0] mt-0.5">
                            {skill.title.split("—")[1]?.trim() ?? skill.summary}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <CopyButton
                          text={skill.prompt}
                          label="Copy Prompt"
                          variant="primary"
                          size="xs"
                        />
                        <button
                          type="button"
                          onClick={() => onSelectSkillByNumber(skill.number)}
                          className="h-7 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold cursor-pointer"
                        >
                          Code
                        </button>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-10 text-center flex flex-col items-center">
            <p className="lede max-w-[46ch]">
              Film the property. Choose the style. Paste the prompt. No editing software to learn.
            </p>
            <p className="kicker mt-3 text-[#0A1228]">
              Every other agent in your market is posting listings.{" "}
              <span className="it">Be the brand.</span>
            </p>
            <div className="mt-6">
              <PrimaryButton href="#directory">Copy Real Estate Skills</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
