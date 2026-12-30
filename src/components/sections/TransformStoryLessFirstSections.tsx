"use client";

import React from "react";
import { AimIcon } from "@/components/icons/Icons";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import {
  FIRST_TIMELINE_STEPS,
  LESS_PAIN_POINTS,
  STORY_CRAFTS,
  TRANSFORM_PAIRS,
} from "@/data/sections";

export function TransformAndStorySections() {
  return (
    <>
      {/* #transform */}
      <section id="transform" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[38ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              The ones who post daily <em>own the room.</em>
            </h2>
            <p className="lede mt-3.5">
              Not the smartest. Not the most qualified. The most visible. Yours can go up tonight.
            </p>
          </Reveal>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-w-[940px] mx-auto">
            {TRANSFORM_PAIRS.map((pair, i) => (
              <Reveal key={pair.was} delay={i * 0.05}>
                <li className="card-surface p-5 sm:p-6 flex items-center justify-between gap-3.5 h-full">
                  <span className="text-[14.5px] text-[#5A6582] line-through decoration-[#0A1228]/30">
                    {pair.was}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-[#0055FF]/10 text-[#0055FF] font-bold flex items-center justify-center shrink-0"
                  >
                    →
                  </span>
                  <b className="text-[15px] sm:text-[16px] font-bold text-[#0A1228] text-right">
                    {pair.now}
                  </b>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228]">
              Visibility turns into trust. Trust turns into opportunities.{" "}
              <span className="it">Be the one they watch.</span>
            </p>
            <div className="mt-6">
              <PrimaryButton href="#skills">Start Building Yours</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* #story (Dark Navy Timeline Rail) */}
      <section id="story" className="sec bg-[#0A1228] text-white dark-surface">
        <div className="wrap max-w-[820px]">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#7FA6FF] mb-3">
              Picture this.
            </p>
            <h2 className="h2 text-white">
              You have something worth seeing. <em>The world is about to.</em>
            </h2>
          </Reveal>

          <div className="mt-10 relative pl-7 sm:pl-10 border-l border-[#A7BFFF]/25 space-y-8">
            <Reveal className="relative">
              <span className="absolute -left-[34px] sm:-left-[46px] top-1.5 w-3 h-3 rounded-full bg-[#0055FF] shadow-[0_0_12px_3px_rgba(0,85,255,0.8)]" />
              <p className="text-[19px] sm:text-[22px] leading-snug text-[#B9C4E0]">
                <b className="text-white font-bold">You have the vision.</b>{" "}
                <span className="text-[#A7BFFF] font-semibold">The brand.</span>{" "}
                <span className="text-[#A7BFFF] font-semibold">The page.</span>{" "}
                <span className="text-white/95">
                  The idea that keeps you up at night.
                </span>
              </p>
            </Reveal>

            <Reveal className="relative" delay={0.05}>
              <span className="absolute -left-[34px] sm:-left-[46px] top-1.5 w-3 h-3 rounded-full bg-[#A7BFFF]/55" />
              <p className="text-[17px] sm:text-[19px] leading-relaxed text-[#B9C4E0]">
                <b className="text-white font-bold">
                  And someone with less than you posts every day.
                </b>{" "}
                They get the comments. They get the DMs. They get the doors that open.
              </p>
            </Reveal>

            <Reveal className="relative" delay={0.1}>
              <span className="absolute -left-[34px] sm:-left-[46px] top-1.5 w-3 h-3 rounded-full bg-[#A7BFFF]/55" />
              <p className="text-[20px] sm:text-[24px] font-bold tracking-tight text-white">
                It isn’t talent. It isn’t luck.{" "}
                <span className="text-[#A7BFFF]">
                  They publish. You were stuck editing.
                </span>
              </p>
            </Reveal>

            <Reveal className="relative" delay={0.15}>
              <span className="absolute -left-[34px] sm:-left-[46px] top-2 w-3 h-3 rounded-full bg-[#A7BFFF]/55" />
              <div className="flex flex-wrap gap-2 mb-3.5">
                {STORY_CRAFTS.map((craft) => (
                  <span
                    key={craft}
                    className="px-3.5 py-1 rounded-full text-[12px] font-semibold bg-white/[0.08] border border-[#A7BFFF]/25 text-[#E9EDFA]"
                  >
                    {craft}
                  </span>
                ))}
              </div>
              <p className="text-[16.5px] leading-relaxed text-[#B9C4E0]">
                Six crafts. One person. No wonder the ideas stayed on your phone, and the dream stayed a dream.
              </p>
            </Reveal>

            <Reveal className="relative" delay={0.2}>
              <span className="absolute -left-[34px] sm:-left-[46px] top-4 w-3.5 h-3.5 rounded-full bg-[#0055FF] shadow-[0_0_16px_4px_rgba(0,85,255,0.9)]" />
              <div className="p-6 rounded-[22px] bg-[#102454]/60 border border-[#7FA6FF]/40 shadow-[0_20px_50px_-24px_rgba(0,85,255,0.5)]">
                <p className="text-[17px] sm:text-[19px] leading-relaxed text-white">
                  <b className="text-[#A7BFFF]">Change the system.</b> Everything else starts moving. 54 unlocked Skills. One Claude. A full studio behind every idea you have, working the second you are.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* #less (6 Pain Points) */}
      <section id="less" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[38ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              The real price of <em>staying in your head.</em>
            </h2>
            <p className="lede mt-3.5">
              Every week you wait, someone else collects the attention that could have been yours.
            </p>
          </Reveal>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-[980px] mx-auto">
            {LESS_PAIN_POINTS.map((item, i) => (
              <Reveal key={item.text} delay={i * 0.04}>
                <li className="card-surface p-5 sm:p-6 h-full flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-[12px] bg-[#0A1228] text-white flex items-center justify-center shrink-0">
                    <AimIcon name={item.icon} className="w-5 h-5" />
                  </div>
                  <p className="text-[15px] font-medium text-[#0A1228] leading-snug">
                    {item.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-10 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228]">
              Your talent was never the problem.{" "}
              <span className="it">The bottleneck was.</span>
            </p>
            <div className="mt-6">
              <PrimaryButton href="#skills">Break Free · Open Skills</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* #first (4 Connected Steps) */}
      <section id="first" className="sec tight">
        <div className="wrap">
          <Reveal className="text-center max-w-[36ch] mx-auto mb-10">
            <h2 className="h2 text-[#0A1228]">
              Imagine never again saying <em>“I’ll post when I have time.”</em>
            </h2>
          </Reveal>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-[980px] mx-auto">
            {FIRST_TIMELINE_STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.06}>
                <li className="card-surface p-6 text-center h-full flex flex-col items-center relative">
                  <div className="relative w-12 h-12 rounded-[15px] bg-[#0055FF] text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(0,85,255,0.65)] mb-4">
                    <AimIcon name={step.icon} className="w-5 h-5" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0A1228] text-white text-[11px] font-extrabold flex items-center justify-center border-2 border-[#F2F5FA]">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0A1228]">{step.label}</h3>
                  <p className="mt-1.5 text-[14.5px] text-[#4B5672]">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-10 text-center flex flex-col items-center">
            <p className="kicker text-[#0A1228] max-w-[44ch]">
              No freelancer. No waiting. No blank timeline.{" "}
              <span className="it">
                Just you, showing up with content that looks like you mean it.
              </span>
            </p>
            <div className="mt-6">
              <PrimaryButton href="#skills">Explore Unlocked Skills</PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
