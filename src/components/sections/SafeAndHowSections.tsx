"use client";

import React from "react";
import { AimIcon } from "@/components/icons/Icons";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { HOW_STEPS, SAFE_CARDS } from "@/data/sections";

export function SafeIntroSection() {
  return (
    <section id="safe" className="sec tight">
      <div className="wrap">
        <Reveal className="text-center max-w-[38ch] mx-auto mb-10 md:mb-14">
          <h2 className="h2 text-[#0A1228]">
            Your first reel goes live <em>tonight. Zero risk.</em>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SAFE_CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.06}>
              <article className="card-surface p-6 md:p-7 h-full flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="w-11 h-11 rounded-[13px] bg-[#0A1228] text-white flex items-center justify-center mb-5 shadow-[0_8px_18px_-8px_rgba(10,18,40,0.45)]">
                    <AimIcon name={card.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-[19px] font-bold tracking-tight text-[#0A1228]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B5672]">
                    {card.body}
                  </p>
                </div>

                {card.pill && (
                  <div className="mt-5 pt-4 border-t border-[#0A1228]/8">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.1em] text-[#0047D6] bg-[#0055FF]/6 border border-[#0047D6]/25">
                      {card.pill}
                    </span>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 flex flex-col items-center text-center">
          <PrimaryButton href="#skills">Explore All 54 Unlocked Skills</PrimaryButton>
          <p className="fine mt-3 max-w-[60ch]">
            $0 · MIT Open Source · Zero paywalls · Runs directly with your Claude plan and local editing tools.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how" className="py-10 md:py-14">
      <div className="wrap">
        <Reveal>
          <div className="relative max-w-[1080px] mx-auto px-5 sm:px-7 py-6 sm:py-7 rounded-[30px] text-white overflow-hidden dark-radial dark-surface shadow-[0_34px_70px_-40px_rgba(10,22,56,0.85)] border border-white/10">
            {/* Subtle Dot Grid Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 dark-dot-grid pointer-events-none"
              style={{
                maskImage: "linear-gradient(100deg, transparent 42%, #000)",
                WebkitMaskImage: "linear-gradient(100deg, transparent 42%, #000)",
              }}
            />

            <div className="relative z-10">
              <h2 className="text-center text-[1.25rem] sm:text-[1.55rem] font-bold tracking-tight text-white">
                Four steps from “I wish I could make that”{" "}
                <em className="font-serif italic font-normal text-[#A7BFFF] text-[1.12em]">
                  to “it’s posted.”
                </em>
              </h2>

              <ol className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                {HOW_STEPS.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex flex-col lg:flex-row items-center lg:items-center text-center lg:text-left gap-3 px-4 py-3.5 rounded-[16px] border border-[#A7BFFF]/20 bg-white/[0.07]"
                    style={{
                      animation: `xhli 8s infinite`,
                      animationDelay: `${i * 2}s`,
                    }}
                  >
                    <span
                      className="w-9 h-9 rounded-[11px] bg-[#0055FF]/35 border border-[#A7BFFF]/35 text-[#A7BFFF] flex items-center justify-center shrink-0"
                      style={{
                        animation: `xhic 8s infinite`,
                        animationDelay: `${i * 2}s`,
                      }}
                    >
                      <AimIcon name={step.icon} className="w-[18px] h-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <b className="block text-[15px] font-bold text-white leading-tight">
                        {step.title}
                      </b>
                      <span className="block text-[12px] text-[#B9C4E0] leading-snug mt-0.5">
                        {step.sub}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Animated Progress Sweep Track */}
              <div
                aria-hidden="true"
                className="relative h-[3px] mt-4 rounded-full bg-white/10 overflow-hidden"
              >
                <span
                  className="block w-1/4 h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #0055FF, #A7BFFF)",
                    animation: "xhrun 8s linear infinite",
                  }}
                />
              </div>

              <p className="mt-3.5 text-center text-[13px] text-[#B9C4E0]">
                No timeline. No blank project. No editor to chase. Just your idea, finished and published, today.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
