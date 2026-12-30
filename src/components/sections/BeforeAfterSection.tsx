"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AimIcon } from "@/components/icons/Icons";
import { CopyButton } from "@/components/ui/CopyButton";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { BEFORE_AFTER_ITEMS } from "@/data/showcase";

interface BeforeAfterSectionProps {
  onSelectSkillByNumber: (skillNumber: string) => void;
}

export function BeforeAfterSection({
  onSelectSkillByNumber,
}: BeforeAfterSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [wipePercent, setWipePercent] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const current = BEFORE_AFTER_ITEMS[activeIdx];

  const updateWipeFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setWipePercent(Math.max(4, Math.min(96, Math.round(pct))));
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: PointerEvent) => updateWipeFromClientX(e.clientX);
    const handleUp = () => setIsDragging(false);
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [isDragging, updateWipeFromClientX]);

  // Live animated 2D Canvas rendering BEFORE vs AFTER states cleanly at 60fps
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = (now - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;
      const splitX = (wipePercent / 100) * w;

      ctx.clearRect(0, 0, w, h);

      // ----- LEFT: BEFORE (flat, unedited raw footage) -----
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();

      const rawGrad = ctx.createLinearGradient(0, 0, 0, h);
      rawGrad.addColorStop(0, "#7E838F");
      rawGrad.addColorStop(1, "#555A66");
      ctx.fillStyle = rawGrad;
      ctx.fillRect(0, 0, w, h);

      // Flat uncropped subject silhouette
      ctx.fillStyle = "#3E434F";
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.72, 130, 160, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8C847E";
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.45, 58, 0, Math.PI * 2);
      ctx.fill();

      // Raw dead-air timeline indicator
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(36, h * 0.84, w - 72, 46);
      ctx.fillStyle = "#B8BFCE";
      ctx.font = "600 20px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(current.beforeLabel, w / 2, h * 0.84 + 30);

      // Static recording timestamp
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.font = "500 18px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`RAW_CLIP_${current.num}.MOV · 00:${String(Math.floor(t % 60)).padStart(2, "0")}`, 34, 88);
      ctx.restore();

      // ----- RIGHT: AFTER (styled studio edit with kinetic motion) -----
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();

      const afterGrad = ctx.createRadialGradient(
        w * 0.5,
        h * 0.25,
        20,
        w * 0.5,
        h * 0.5,
        h * 0.8
      );
      afterGrad.addColorStop(0, current.palette.bgTop);
      afterGrad.addColorStop(1, current.palette.bgBottom);
      ctx.fillStyle = afterGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle motion-grid dots
      ctx.fillStyle = "rgba(167,191,255,0.12)";
      for (let gx = 28; gx < w; gx += 32) {
        for (let gy = 40; gy < h; gy += 32) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Giant kinetic background text
      const pulse = 1 + Math.sin(t * 2.1) * 0.025;
      ctx.save();
      ctx.translate(w / 2, h * 0.27);
      ctx.scale(pulse, pulse);
      ctx.fillStyle = "rgba(167,191,255,0.22)";
      ctx.font = "800 62px Anton, Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(current.captionPreview[0], 0, 0);
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.font = "800 46px Inter, sans-serif";
      ctx.fillText(current.captionPreview[1], 0, 58);
      ctx.restore();

      // Dynamic zoomed foreground subject silhouette with rim glow
      const zoom = 1.06 + Math.sin(t * 1.6) * 0.03;
      ctx.save();
      ctx.translate(w / 2, h * 0.58);
      ctx.scale(zoom, zoom);
      ctx.shadowColor = current.palette.accent;
      ctx.shadowBlur = 32;
      ctx.fillStyle = "#0B1535";
      ctx.beginPath();
      ctx.ellipse(0, 125, 118, 145, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#192C66";
      ctx.beginPath();
      ctx.arc(0, -80, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Floating glass UI badge
      const floatY = Math.sin(t * 2.6) * 6;
      ctx.fillStyle = "rgba(10, 18, 40, 0.78)";
      ctx.strokeStyle = "rgba(167, 191, 255, 0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(w * 0.52, h * 0.38 + floatY, 210, 62, 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#A7BFFF";
      ctx.font = "700 15px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`SKILL ${current.skillNumber} APPLIED`, w * 0.52 + 18, h * 0.38 + floatY + 26);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 17px Inter, sans-serif";
      ctx.fillText(current.label, w * 0.52 + 18, h * 0.38 + floatY + 49);

      // Word-by-word active caption bar
      const wordIdx = Math.floor(t * 1.4) % current.captionPreview.length;
      ctx.fillStyle = current.palette.accent;
      ctx.beginPath();
      ctx.roundRect(w * 0.14, h * 0.8, w * 0.72, 64, 16);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 26px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(current.captionPreview[wordIdx], w / 2, h * 0.8 + 41);

      // Audio waveform bars
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      for (let b = 0; b < 18; b++) {
        const bh = 8 + Math.abs(Math.sin(t * 6 + b * 0.7)) * 26;
        ctx.fillRect(108 + b * 18, h * 0.91 - bh / 2, 7, bh);
      }

      ctx.restore();

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [current, wipePercent]);

  const handlePrev = () =>
    setActiveIdx((p) => (p - 1 + BEFORE_AFTER_ITEMS.length) % BEFORE_AFTER_ITEMS.length);
  const handleNext = () =>
    setActiveIdx((p) => (p + 1) % BEFORE_AFTER_ITEMS.length);

  return (
    <section id="proof" className="sec band-alt">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading + 7 Selector Tabs */}
          <div>
            <Reveal>
              <h2 className="h2 text-[#0A1228]">
                Don’t take our word for it.{" "}
                <em>Watch what one prompt makes.</em>
              </h2>
              <p className="lede mt-3.5 max-w-[38ch]">
                Now picture your name and your brand on them. Drag the comparison line.
              </p>
            </Reveal>

            <div
              role="tablist"
              aria-label="Before and after comparison styles"
              className="mt-7 flex lg:grid lg:grid-cols-2 gap-2.5 overflow-x-auto no-scrollbar pb-2"
            >
              {BEFORE_AFTER_ITEMS.map((item, idx) => {
                const active = idx === activeIdx;
                const isLast = idx === BEFORE_AFTER_ITEMS.length - 1;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`text-left px-4 py-3.5 rounded-[16px] border transition-all cursor-pointer shrink-0 lg:shrink ${
                      isLast ? "lg:col-span-2" : ""
                    } ${
                      active
                        ? "bg-[#0A1228] text-white border-[#0A1228] shadow-[0_12px_28px_-14px_rgba(10,18,40,0.6)]"
                        : "bg-white text-[#0A1228] border-[#0A1228]/12 hover:border-[#0A1228]/35"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-[12px] font-extrabold tracking-wider ${
                          active ? "text-[#7FA6FF]" : "text-[#0047D6]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-[14.5px] font-bold whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                    <p
                      className={`hidden lg:block text-[12.5px] mt-1 ${
                        active ? "text-[#B9C4E0]" : "text-[#5A6582]"
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Style Unlocked Prompt Bar */}
            <div className="mt-5 p-4 rounded-[18px] bg-white border border-[#0A1228]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0047D6]">
                  Skill {current.skillNumber} · {current.afterLabel}
                </p>
                <p className="text-[13.5px] text-[#0A1228] font-medium mt-1 truncate">
                  {current.prompt}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <CopyButton text={current.prompt} label="Copy Style Prompt" variant="primary" size="sm" />
                <button
                  type="button"
                  onClick={() => onSelectSkillByNumber(current.skillNumber)}
                  className="h-8 px-3 rounded-xl border border-[#0A1228]/15 text-[12px] font-semibold text-[#0A1228] hover:bg-[#F1F4FA] cursor-pointer"
                >
                  Open Skill
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Canvas Wipe Slider */}
          <div className="flex flex-col items-center">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Before and after comparison wipe"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={wipePercent}
              onPointerDown={(e) => {
                setIsDragging(true);
                updateWipeFromClientX(e.clientX);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") setWipePercent((v) => Math.max(4, v - 5));
                if (e.key === "ArrowRight") setWipePercent((v) => Math.min(96, v + 5));
              }}
              className="relative w-[290px] sm:w-[330px] lg:w-full aspect-[9/16] rounded-[26px] p-[9px] bg-white/80 border border-[#0A1228]/15 shadow-[0_32px_70px_-30px_rgba(10,18,40,0.45)] cursor-ew-resize select-none touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0055FF]"
            >
              <div className="relative w-full h-full rounded-[19px] overflow-hidden bg-[#0A1228]">
                <canvas
                  ref={canvasRef}
                  width={540}
                  height={960}
                  aria-hidden="true"
                  className="w-full h-full block"
                />

                {/* BEFORE / AFTER tags */}
                <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider text-white bg-black/60 border border-white/20 backdrop-blur-sm">
                  BEFORE
                </span>
                <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-wider text-white bg-[#0055FF]/85 border border-white/25 backdrop-blur-sm">
                  AFTER
                </span>

                {/* Vertical Divider & Drag Handle */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 z-30 w-[2px] bg-white shadow-[0_0_14px_rgba(0,0,0,0.6)] pointer-events-none"
                  style={{ left: `${wipePercent}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#0A1228] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] border border-[#0A1228]/10">
                    <AimIcon name="wipeArrows" className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Prev / Counter / Next */}
            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous comparison"
                className="w-10 h-10 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white font-bold flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(0,85,255,0.55)] transition-transform hover:scale-108 cursor-pointer"
              >
                ‹
              </button>
              <span className="text-[13.5px] font-semibold text-[#0A1228] min-w-[125px] text-center">
                {current.label} · {activeIdx + 1} / {BEFORE_AFTER_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next comparison"
                className="w-10 h-10 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white font-bold flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(0,85,255,0.55)] transition-transform hover:scale-108 cursor-pointer"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* Bottom centered subhead & CTA */}
        <Reveal className="mt-14 text-center flex flex-col items-center">
          <p className="kicker text-[#0A1228]">
            The video is just the start.{" "}
            <em className="font-serif italic text-[#0047D6] text-[1.12em]">
              The brand you build with it is the point.
            </em>
          </p>
          <div className="mt-6">
            <PrimaryButton href="#skills">Explore All 54 Skills</PrimaryButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
