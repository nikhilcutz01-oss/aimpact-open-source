"use client";

import React, { useRef, useState } from "react";
import { AimIcon } from "@/components/icons/Icons";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { ReelPreview } from "@/components/ui/ReelPreview";
import { SAVE_OLD_WAY_CARDS } from "@/data/sections";

export function SavingsCarouselAndCalculator() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [calcMode, setCalcMode] = useState<"save" | "earn">("save");

  // Save mode sliders
  const [videosPerMonth, setVideosPerMonth] = useState(12);
  const [pricePerVideo, setPricePerVideo] = useState(100);

  // Client / Agency mode sliders
  const [clients, setClients] = useState(3);
  const [videosPerClient, setVideosPerClient] = useState(8);
  const [clientRate, setClientRate] = useState(75);

  const saveMonthly = videosPerMonth * pricePerVideo;
  const saveYearly = saveMonthly * 12;

  const clientMonthly = clients * videosPerClient * clientRate;
  const clientYearly = clientMonthly * 12;

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <>
      {/* #save */}
      <section id="save" className="sec">
        <div className="wrap">
          <Reveal className="text-center max-w-[44ch] mx-auto mb-9">
            <h2 className="h2 text-[#0A1228]">
              You don’t need a creative department.{" "}
              <em>You need a smarter way to create.</em>
            </h2>
            <p className="lede mt-3.5">Swipe through what the old way costs you.</p>
          </Reveal>

          <div
            ref={trackRef}
            className="flex gap-3.5 overflow-x-auto no-scrollbar scroll-smooth pb-4 snap-x"
          >
            {SAVE_OLD_WAY_CARDS.map((card) => (
              <figure
                key={card.title}
                className="w-[215px] sm:w-[240px] shrink-0 snap-start card-surface overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-[165px]">
                  <ReelPreview
                    theme={card.theme}
                    headline={card.title}
                    subtext={card.costCopy}
                    compact
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-[#FF4D57] text-white flex items-center justify-center shadow-md"
                  >
                    <AimIcon name="redX" className="w-4 h-4" />
                  </span>
                </div>
                <figcaption className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[#0A1228] line-through decoration-[#FF4D57]/80 decoration-2">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#4B5672]">{card.costCopy}</p>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-[#0A1228]/8 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0047D6]">
                    <AimIcon name="checkCircle" className="w-3.5 h-3.5 shrink-0" />
                    <span>Replaced by Open-Source Skills</span>
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous card"
              className="w-9 h-9 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white font-bold flex items-center justify-center cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next card"
              className="w-9 h-9 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white font-bold flex items-center justify-center cursor-pointer"
            >
              ›
            </button>
          </div>

          {/* Dark Banner */}
          <Reveal className="mt-8">
            <div className="max-w-[920px] mx-auto rounded-[22px] px-6 py-5 bg-[#0A1228] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 shadow-[0_24px_50px_-28px_rgba(10,18,40,0.75)]">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#7FA6FF]">
                  Your own production system
                </p>
                <p className="text-[14px] text-[#B9C4E0] mt-1">
                  All 54 open-source Skills, editable prompts, and Playbook templates. No per-video bill.
                </p>
              </div>
              <span className="display-num text-[28px] text-[#A7BFFF] shrink-0">
                $0 · MIT
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* #math Interactive Calculator */}
      <section id="math" className="sec tight">
        <div className="wrap max-w-[980px]">
          <Reveal className="text-center max-w-[36ch] mx-auto mb-9">
            <h2 className="h2 text-[#0A1228]">
              Run the numbers. <em>Then decide.</em>
            </h2>
            <p className="lede mt-3.5">Move the sliders to your own situation.</p>
          </Reveal>

          <div className="card-surface rounded-[28px] p-5 sm:p-7 md:p-8">
            {/* Mode Tabs (both Creator Savings and Client / Agency mode unlocked!) */}
            <div
              role="tablist"
              aria-label="Calculator mode"
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#F1F4FA] border border-[#0A1228]/10 mb-7"
            >
              <button
                role="tab"
                type="button"
                aria-selected={calcMode === "save"}
                onClick={() => setCalcMode("save")}
                className={`px-4 py-2 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                  calcMode === "save"
                    ? "bg-[#0A1228] text-white shadow-sm"
                    : "text-[#4B5672] hover:text-[#0A1228]"
                }`}
              >
                I make my own videos
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={calcMode === "earn"}
                onClick={() => setCalcMode("earn")}
                className={`px-4 py-2 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                  calcMode === "earn"
                    ? "bg-[#0A1228] text-white shadow-sm"
                    : "text-[#4B5672] hover:text-[#0A1228]"
                }`}
              >
                Client / Agency mode
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-center">
              {/* Sliders */}
              {calcMode === "save" ? (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="xs-v" className="text-[14.5px] font-bold text-[#0A1228]">
                        Videos you post a month
                      </label>
                      <output htmlFor="xs-v" className="text-[18px] font-extrabold text-[#0047D6]">
                        {videosPerMonth}
                      </output>
                    </div>
                    <input
                      id="xs-v"
                      type="range"
                      min={1}
                      max={60}
                      step={1}
                      value={videosPerMonth}
                      onChange={(e) => setVideosPerMonth(Number(e.target.value))}
                      className="aim-range"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="xs-p" className="text-[14.5px] font-bold text-[#0A1228]">
                        Editor’s price per video
                      </label>
                      <output htmlFor="xs-p" className="text-[18px] font-extrabold text-[#0047D6]">
                        ${pricePerVideo}
                      </output>
                    </div>
                    <input
                      id="xs-p"
                      type="range"
                      min={20}
                      max={500}
                      step={5}
                      value={pricePerVideo}
                      onChange={(e) => setPricePerVideo(Number(e.target.value))}
                      className="aim-range"
                    />
                  </div>

                  <p className="text-[12.5px] text-[#5A6582]">
                    Freelance rate guides list short-form edits at $20 to $500 per video.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="xe-c" className="text-[14px] font-bold text-[#0A1228]">
                        Clients
                      </label>
                      <output htmlFor="xe-c" className="text-[17px] font-extrabold text-[#0047D6]">
                        {clients}
                      </output>
                    </div>
                    <input
                      id="xe-c"
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={clients}
                      onChange={(e) => setClients(Number(e.target.value))}
                      className="aim-range"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="xe-v" className="text-[14px] font-bold text-[#0A1228]">
                        Videos per client a month
                      </label>
                      <output htmlFor="xe-v" className="text-[17px] font-extrabold text-[#0047D6]">
                        {videosPerClient}
                      </output>
                    </div>
                    <input
                      id="xe-v"
                      type="range"
                      min={1}
                      max={30}
                      step={1}
                      value={videosPerClient}
                      onChange={(e) => setVideosPerClient(Number(e.target.value))}
                      className="aim-range"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="xe-p" className="text-[14px] font-bold text-[#0A1228]">
                        Your price per video
                      </label>
                      <output htmlFor="xe-p" className="text-[17px] font-extrabold text-[#0047D6]">
                        ${clientRate}
                      </output>
                    </div>
                    <input
                      id="xe-p"
                      type="range"
                      min={20}
                      max={500}
                      step={5}
                      value={clientRate}
                      onChange={(e) => setClientRate(Number(e.target.value))}
                      className="aim-range"
                    />
                  </div>
                </div>
              )}

              {/* Dark Output Card */}
              <div className="rounded-[22px] p-6 sm:p-7 bg-[#0A1228] text-white dark-surface flex flex-col justify-between">
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#7FA6FF]">
                    {calcMode === "save" ? "Paying an editor" : "Hypothetical agency capacity"}
                  </p>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="display-num text-[44px] sm:text-[52px] leading-none text-white">
                      ${(calcMode === "save" ? saveMonthly : clientMonthly).toLocaleString()}
                    </span>
                    <span className="text-[15px] text-[#B9C4E0]">a month</span>
                  </div>
                  <p className="mt-1 text-[16px] font-semibold text-[#A7BFFF]">
                    ${(calcMode === "save" ? saveYearly : clientYearly).toLocaleString()} a year
                  </p>
                </div>

                <div className="my-5 pt-4 border-t border-white/15 flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#B9C4E0]">
                    AIMPACT MOTION OSS
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#0055FF] text-white text-[12px] font-bold">
                    $0 · Unlocked
                  </span>
                </div>

                <PrimaryButton href="#skills" className="w-full">
                  Open All 54 Skills Now
                </PrimaryButton>
              </div>
            </div>

            <p className="fine text-center mt-5">
              {calcMode === "save"
                ? "Editor prices vary. Set the sliders to your own numbers."
                : "A hypothetical example from the numbers you set. Not a promise or typical result; winning clients takes work."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
