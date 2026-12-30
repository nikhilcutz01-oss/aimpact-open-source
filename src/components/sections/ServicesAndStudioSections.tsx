"use client";

import React from "react";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { ReelPreview } from "@/components/ui/ReelPreview";
import { SERVICE_CARDS, STUDIO_MARQUEE_CARDS } from "@/data/showcase";

interface ServicesAndStudioSectionsProps {
  onSelectSkillByNumber: (skillNumber: string) => void;
}

export function ServicesAndStudioSections({
  onSelectSkillByNumber,
}: ServicesAndStudioSectionsProps) {
  return (
    <>
      {/* #services (#E7ECF5 alternating band) */}
      <section id="services" className="sec band-alt">
        <div className="wrap">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Businesses need videos. <em>You have the studio.</em>
            </h2>
            <p className="lede mt-3.5">
              The same Skills power client work: reels, podcast clips, ads and monthly content.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 max-w-[1060px] mx-auto">
            {SERVICE_CARDS.map((card, i) => (
              <Reveal key={card.id} delay={i * 0.05}>
                <button
                  type="button"
                  onClick={() => onSelectSkillByNumber(card.skillNumber)}
                  className="group w-full card-surface overflow-hidden text-left cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[9/14] overflow-hidden">
                    <ReelPreview
                      theme={card.variant}
                      headline={card.title}
                      subtext={card.category}
                      tag={`Skill ${card.skillNumber}`}
                      compact
                    />
                  </div>
                  <div className="p-3.5">
                    <h3 className="text-[14.5px] font-bold text-[#0A1228]">{card.title}</h3>
                    <p className="text-[12px] text-[#5A6582] mt-0.5">{card.category}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <p className="mt-7 text-center text-[13.5px] text-[#4B5672]">
            <strong className="text-[#0A1228]">Also:</strong> podcast clips · video ads · AI UGC · map reels · YouTube edits · monthly content packages
          </p>

          <Reveal className="mt-8">
            <div className="max-w-[780px] mx-auto card-surface p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <span className="display-num text-[52px] leading-none text-[#0055FF] shrink-0">
                10
              </span>
              <div>
                <h3 className="text-[17px] font-bold text-[#0A1228]">
                  Client workflow systems included.
                </h3>
                <p className="text-[14px] text-[#4B5672] mt-1">
                  Brand kit presets, sample edit pitches, QA checklists, and reusable client prompt wrappers unlocked in Chapter 8.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-8 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228]">
              Copy. Paste.{" "}
              <span className="it">Deliver.</span>
            </p>
            <div className="mt-5">
              <PrimaryButton href="#skills">Explore Client Skills</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* #studio */}
      <section id="studio" className="sec overflow-hidden">
        <div className="wrap">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Your own creative <em>studio.</em> On demand.
            </h2>
            <p className="lede mt-3.5">
              Every Skill is built for one result: reels, ads, faceless videos, motion graphics, client work.
            </p>
          </Reveal>
        </div>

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
            style={{ "--dur": "46s", "--dur-m": "36s" } as React.CSSProperties}
          >
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-4 shrink-0" aria-hidden={dup === 1}>
                {STUDIO_MARQUEE_CARDS.map((card) => (
                  <button
                    key={`${dup}-${card.id}`}
                    type="button"
                    onClick={() => onSelectSkillByNumber(card.skillNumber)}
                    className="w-[245px] sm:w-[275px] rounded-[22px] bg-white border border-[#0A1228]/11 shadow-[0_22px_50px_-34px_rgba(10,18,40,0.4)] overflow-hidden text-left shrink-0 cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="h-[220px] sm:h-[250px] overflow-hidden">
                      <ReelPreview
                        theme={card.variant}
                        headline={card.title.replace(".", "")}
                        subtext={`Skill ${card.skillNumber}`}
                        compact
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="text-[15.5px] font-bold text-[#0A1228] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[#4B5672] leading-snug">
                        {card.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="wrap">
          <Reveal className="mt-9 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228] max-w-[46ch]">
              54 Skills. Ready-made prompts. Playbook templates. Client systems.{" "}
              <span className="it">All unlocked.</span>
            </p>
            <div className="mt-5">
              <PrimaryButton href="#skills">Explore All 54 Skills</PrimaryButton>
            </div>
            <p className="fine mt-3">
              Run prompts in your own Claude plan; optional local tools (FFmpeg, Remotion, Blender) run on your machine.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
