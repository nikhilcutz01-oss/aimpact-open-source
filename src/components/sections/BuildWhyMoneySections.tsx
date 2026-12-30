"use client";

import React from "react";
import { AimIcon } from "@/components/icons/Icons";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { ReelPreview } from "@/components/ui/ReelPreview";
import {
  BUILD_EMPIRE_CARDS,
  MONEY_PILLS,
  WHY_STACK_CARDS,
} from "@/data/sections";

interface BuildWhyMoneySectionsProps {
  onSelectSkillByNumber: (skillNumber: string) => void;
}

function CostComparisonIllustration() {
  return (
    <svg viewBox="0 0 270 480" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id="ill-bg-1" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#17327F" />
          <stop offset="100%" stopColor="#0A1228" />
        </linearGradient>
        <pattern id="ill-dots-1" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#A7BFFF" fillOpacity="0.18" />
        </pattern>
      </defs>
      <rect width="270" height="480" rx="18" fill="url(#ill-bg-1)" />
      <rect width="270" height="480" rx="18" fill="url(#ill-dots-1)" />

      <text
        x="135"
        y="46"
        textAnchor="middle"
        fill="#A7BFFF"
        fontSize="11"
        fontWeight="700"
        letterSpacing="2"
      >
        AN EDITOR, UP TO
      </text>

      {/* 3 Tilted $500 cards */}
      <g transform="translate(24, 72) rotate(-8)">
        <rect width="84" height="118" rx="12" fill="#1E2C54" stroke="#7FA6FF" strokeOpacity="0.35" />
        <circle cx="18" cy="18" r="9" fill="#0055FF" />
        <text x="18" y="22" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">1</text>
        <text x="42" y="96" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">$500</text>
      </g>
      <g transform="translate(154, 78) rotate(8)">
        <rect width="84" height="118" rx="12" fill="#192548" stroke="#7FA6FF" strokeOpacity="0.35" />
        <circle cx="18" cy="18" r="9" fill="#0055FF" />
        <text x="18" y="22" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">3</text>
        <text x="42" y="96" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">$500</text>
      </g>
      <g transform="translate(90, 66)">
        <rect width="90" height="128" rx="14" fill="#0F1C44" stroke="#A7BFFF" strokeOpacity="0.6" />
        <circle cx="20" cy="20" r="10" fill="#0055FF" />
        <text x="20" y="24" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">2</text>
        <text x="45" y="102" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">$500</text>
      </g>

      {/* Serrated white receipt card */}
      <path
        d="M28 240 H242 V432 L228 424 L214 432 L200 424 L186 432 L172 424 L158 432 L144 424 L130 432 L116 424 L102 432 L88 424 L74 432 L60 424 L46 432 L28 424 Z"
        fill="#FFFFFF"
      />
      <text x="135" y="276" textAnchor="middle" fill="#0047D6" fontSize="11" fontWeight="800" letterSpacing="1.8">
        AIMPACT MOTION OSS
      </text>
      <text x="135" y="346" textAnchor="middle" fill="#0A1228" fontSize="56" fontWeight="800">
        $0
      </text>
      <rect x="64" y="368" width="142" height="32" rx="16" fill="#EEF3FF" />
      <circle cx="84" cy="384" r="9" fill="#0055FF" />
      <path d="M80 384l3 3 5-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <text x="145" y="388" textAnchor="middle" fill="#0047D6" fontSize="12" fontWeight="700">
        100% open source
      </text>
    </svg>
  );
}

function TimelinePlayheadIllustration() {
  return (
    <svg viewBox="0 0 270 480" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id="ill-bg-3" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#17327F" />
          <stop offset="100%" stopColor="#0A1228" />
        </linearGradient>
      </defs>
      <rect width="270" height="480" rx="18" fill="url(#ill-bg-3)" />
      <text x="135" y="44" textAnchor="middle" fill="#A7BFFF" fontSize="11" fontWeight="700" letterSpacing="2">
        BY HAND, 10+ HOURS
      </text>

      {/* Preview box with selection frame */}
      <rect x="34" y="64" width="202" height="122" rx="12" fill="#0B142C" stroke="#5C8DFF" strokeOpacity="0.4" />
      <rect x="60" y="84" width="150" height="82" rx="8" fill="#172A63" stroke="#2B74FF" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x="135" y="130" textAnchor="middle" fill="#E9EDFA" fontSize="13" fontWeight="700">
        Timeline Edit
      </text>

      {/* Timeline tracks */}
      <g transform="translate(26, 206)">
        <rect width="218" height="72" rx="10" fill="#060B1E" stroke="#A7BFFF" strokeOpacity="0.2" />
        <rect x="10" y="12" width="44" height="14" rx="4" fill="#2B74FF" />
        <rect x="58" y="12" width="66" height="14" rx="4" fill="#0055FF" />
        <rect x="128" y="12" width="80" height="14" rx="4" fill="#5C8DFF" />
        <rect x="10" y="32" width="90" height="12" rx="4" fill="#1F3B8C" />
        <rect x="104" y="32" width="104" height="12" rx="4" fill="#2B74FF" opacity="0.65" />
        {/* Waveform */}
        {Array.from({ length: 24 }).map((_, i) => {
          const h = 5 + ((i * 7) % 12);
          return (
            <rect
              key={i}
              x={12 + i * 8.2}
              y={58 - h / 2}
              width="4"
              height={h}
              rx="2"
              fill="#7FA6FF"
              opacity="0.7"
            />
          );
        })}
      </g>

      {/* Animated Playhead */}
      <g style={{ animation: "gph 3.6s ease-in-out alternate infinite" }}>
        <line x1="0" y1="198" x2="0" y2="286" stroke="#FF5A5F" strokeWidth="2.5" />
        <polygon points="-6,198 6,198 0,206" fill="#FF5A5F" />
      </g>

      {/* Bottom White Card: WITH CLAUDE */}
      <rect x="26" y="306" width="218" height="138" rx="18" fill="#FFFFFF" />
      <text x="135" y="340" textAnchor="middle" fill="#0047D6" fontSize="11" fontWeight="800" letterSpacing="1.8">
        WITH CLAUDE
      </text>
      <text x="135" y="388" textAnchor="middle" fill="#0A1228" fontSize="34" fontWeight="800">
        1 prompt
      </text>
      <rect x="64" y="402" width="142" height="28" rx="14" fill="#EEF3FF" />
      <text x="135" y="420" textAnchor="middle" fill="#0047D6" fontSize="12" fontWeight="700">
        no timeline
      </text>
    </svg>
  );
}

export function BuildWhyMoneySections({
  onSelectSkillByNumber,
}: BuildWhyMoneySectionsProps) {
  return (
    <>
      {/* #build */}
      <section id="build" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Pick your <em>empire.</em> Build it this week.
            </h2>
            <p className="lede mt-3.5">
              Your ambitions were never too big. Your tools were too small. What will you build first?
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUILD_EMPIRE_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.05}>
                <article className="card-surface p-6 h-full flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                  <div>
                    <div className="w-11 h-11 rounded-[13px] bg-[#0A1228] text-white flex items-center justify-center mb-5">
                      <AimIcon name={card.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="text-[18px] font-bold text-[#0A1228] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B5672]">
                      {card.body}
                    </p>
                  </div>
                  {card.pill && (
                    <div className="mt-5 pt-3.5 border-t border-[#0A1228]/8">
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

          <Reveal className="mt-9 flex flex-col items-center text-center">
            <PrimaryButton href="#skills">Explore All 54 Unlocked Skills</PrimaryButton>
            <p className="fine mt-3">
              Individual results depend on your content, strategy, effort and consistency. 100% open-source MIT.
            </p>
          </Reveal>
        </div>
      </section>

      {/* #why */}
      <section id="why" className="sec tight">
        <div className="wrap">
          <Reveal className="text-center max-w-[38ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Your creativity shouldn’t <em>need a budget.</em>
            </h2>
            <p className="lede mt-3.5">
              Editors, software, revisions, delays. Or one reusable system for every idea you have.
            </p>
          </Reveal>

          <div className="space-y-4 max-w-[980px] mx-auto">
            {WHY_STACK_CARDS.map((card, i) => {
              const isDark = card.variant === "dark";
              const mediaFirst = card.id === "m1" || card.id === "m3";
              return (
                <Reveal key={card.id} delay={i * 0.05}>
                  <article
                    className={`rounded-[26px] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-9 items-center border ${
                      isDark
                        ? "bg-[#0A1228] text-white border-white/10 dark-surface shadow-[0_28px_60px_-30px_rgba(10,18,40,0.7)]"
                        : "bg-white text-[#0A1228] border-[#0A1228]/11 shadow-[0_22px_50px_-34px_rgba(10,18,40,0.35)]"
                    }`}
                  >
                    <div className={mediaFirst ? "md:order-2" : "md:order-1"}>
                      <h3 className="text-[24px] sm:text-[29px] font-extrabold tracking-tight leading-[1.12]">
                        {card.titlePrefix}
                        <em
                          className={`font-serif italic font-normal text-[1.12em] ${
                            isDark ? "text-[#A7BFFF]" : "text-[#0047D6]"
                          }`}
                        >
                          {card.titleEm}
                        </em>
                      </h3>
                      <p
                        className={`mt-3 text-[15.5px] leading-relaxed ${
                          isDark ? "text-[#B9C4E0]" : "text-[#4B5672]"
                        }`}
                      >
                        {card.body}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectSkillByNumber(card.skillNumber)}
                        className={`mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold cursor-pointer ${
                          isDark
                            ? "text-[#7FA6FF] hover:text-white"
                            : "text-[#0047D6] hover:text-[#0055FF]"
                        }`}
                      >
                        <span>Open Skill {card.skillNumber}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>

                    <div
                      className={`mx-auto w-[220px] sm:w-[250px] aspect-[9/16] rounded-[18px] overflow-hidden border ${
                        isDark ? "border-white/15" : "border-[#0A1228]/12"
                      } ${mediaFirst ? "md:order-1" : "md:order-2"}`}
                    >
                      {card.id === "m1" ? (
                        <CostComparisonIllustration />
                      ) : card.id === "m3" ? (
                        <TimelinePlayheadIllustration />
                      ) : card.id === "m2" ? (
                        <ReelPreview
                          theme="saas-dark"
                          headline="BIG-BRAND"
                          subtext="Motion + captions on demand"
                          tag="Skill 22"
                        />
                      ) : (
                        <ReelPreview
                          theme="real-estate"
                          headline="VILLA TOUR"
                          subtext="Listings without a crew"
                          tag="Skill RE1"
                        />
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* #money */}
      <section id="money" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[38ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Turn the skill <em>into your craft.</em>
            </h2>
            <p className="lede mt-3.5">
              Every business needs video. Be the one who knows how to make it.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.6fr] gap-4 max-w-[1040px] mx-auto items-stretch">
            <Reveal>
              <div className="h-full rounded-[24px] p-7 sm:p-8 bg-[#0A1228] text-white dark-surface flex flex-col justify-between shadow-[0_28px_60px_-30px_rgba(10,18,40,0.7)] border border-white/10">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7FA6FF]">
                    The freedom math
                  </p>
                  <p className="mt-4 display-num text-[38px] sm:text-[44px] leading-none text-white">
                    0 editors to wait for
                  </p>
                </div>
                <p className="mt-6 text-[15px] leading-relaxed text-[#B9C4E0]">
                  No per-video bill. No retainer. No revisions queue. Open-source MIT license, then create as often as you want, on your schedule.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 h-full">
                {MONEY_PILLS.map((pill) => (
                  <li
                    key={pill.label}
                    className="card-surface p-5 flex items-center gap-3.5"
                  >
                    <span className="w-10 h-10 rounded-[12px] bg-[#0A1228] text-white flex items-center justify-center shrink-0">
                      <AimIcon name={pill.icon} className="w-5 h-5" />
                    </span>
                    <span className="text-[15px] font-bold text-[#0A1228]">
                      {pill.label}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <p className="fine text-center mt-5 max-w-[64ch] mx-auto">
            Examples of what creators build with automated video skills. Results depend on your effort, market, and execution.
          </p>

          <div className="mt-7 flex justify-center">
            <PrimaryButton href="#skills">Explore All 54 Skills</PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
