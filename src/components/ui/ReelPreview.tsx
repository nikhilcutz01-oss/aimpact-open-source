"use client";

import React from "react";
import Image from "next/image";

export type ReelTheme =
  | "talking-head"
  | "ai-depth"
  | "doc-noir"
  | "saas-dark"
  | "real-estate"
  | "kinetic-red"
  | "collage-light"
  | "poster-cobalt"
  | "style-copy"
  | "doc-vox"
  | "story-edit"
  | "ai-person"
  | "saas-ad"
  | "3d-motion"
  | "growth-carousel"
  | "client-kit";

interface ReelPreviewProps {
  theme: ReelTheme;
  headline?: string;
  subtext?: string;
  tag?: string;
  compact?: boolean;
  className?: string;
}

export function ReelPreview({
  theme,
  headline = "One prompt.",
  subtext = "Studio finish",
  tag,
  compact = false,
  className = "",
}: ReelPreviewProps) {
  const isDocOrStory =
    theme === "doc-noir" || theme === "doc-vox" || theme === "story-edit";
  const isDarkTech =
    theme === "saas-dark" ||
    theme === "saas-ad" ||
    theme === "3d-motion" ||
    theme === "poster-cobalt" ||
    theme === "ai-depth" ||
    theme === "ai-person";
  const isRealEstate = theme === "real-estate";
  const isLight =
    theme === "talking-head" ||
    theme === "collage-light" ||
    theme === "kinetic-red" ||
    theme === "growth-carousel" ||
    theme === "style-copy" ||
    theme === "client-kit";

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{
        background: isDocOrStory
          ? "#07090E"
          : isRealEstate
            ? "linear-gradient(165deg, #0D1F4D 0%, #09132B 58%, #040814 100%)"
            : isDarkTech
              ? "radial-gradient(circle at 50% 25%, #1D3F9E 0%, #0A1432 52%, #050916 100%)"
              : theme === "kinetic-red"
                ? "linear-gradient(180deg, #F4ECEA 0%, #DFD5D4 100%)"
                : "linear-gradient(180deg, #F2EBE3 0%, #DDD6CE 100%)",
      }}
    >
      {/* Background image layers for local photorealistic fidelity */}
      {isDocOrStory && (
        <Image
          src="/images/editorial-doc.jpg"
          alt="Editorial documentary background"
          fill
          sizes="300px"
          className="object-cover opacity-80 mix-blend-luminosity scale-105"
        />
      )}
      {isDarkTech && (
        <Image
          src="/images/studio-cover.jpg"
          alt="Motion studio light plane backdrop"
          fill
          sizes="300px"
          className="object-cover opacity-45 mix-blend-screen"
        />
      )}

      {/* Procedural Architectural Villa / Spotlight / Creator Silhouettes */}
      {isRealEstate && (
        <svg viewBox="0 0 270 480" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="re-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B3C94" />
              <stop offset="65%" stopColor="#081229" />
              <stop offset="100%" stopColor="#040814" />
            </linearGradient>
            <linearGradient id="re-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFD89B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#F0984B" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="270" height="480" fill="url(#re-sky)" />
          <circle cx="205" cy="95" r="90" fill="#2B74FF" opacity="0.22" />
          {/* Modern cantilever villa */}
          <path d="M18 275 L252 275 L252 300 L18 300 Z" fill="#121E3D" />
          <rect x="34" y="185" width="202" height="90" rx="4" fill="#0B142C" stroke="#5C8DFF" strokeOpacity="0.35" />
          <rect x="48" y="198" width="84" height="62" rx="2" fill="url(#re-glass)" />
          <rect x="146" y="198" width="76" height="62" rx="2" fill="url(#re-glass)" opacity="0.85" />
          <rect x="22" y="176" width="226" height="12" rx="2" fill="#E7ECF5" opacity="0.92" />
          {/* Infinity pool reflection */}
          <rect x="28" y="305" width="214" height="58" rx="6" fill="#0E2E7A" stroke="#7FA6FF" strokeOpacity="0.4" />
          <rect x="48" y="314" width="84" height="24" rx="2" fill="#F0984B" opacity="0.22" />
          {/* Map pin ring */}
          <circle cx="208" cy="142" r="14" fill="#0055FF" fillOpacity="0.25" stroke="#7FA6FF" strokeWidth="1.5" />
          <circle cx="208" cy="142" r="4.5" fill="#FFFFFF" />
        </svg>
      )}

      {isLight && (
        <svg viewBox="0 0 270 480" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="light-sp" cx="50%" cy="32%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D6CFC8" stopOpacity="0.45" />
            </radialGradient>
          </defs>
          <rect width="270" height="480" fill="url(#light-sp)" />
          {/* Minimal studio frame + silhouette */}
          <rect x="165" y="16" width="88" height="210" rx="6" fill="#C49A6C" opacity="0.28" />
          <rect x="172" y="24" width="74" height="194" rx="4" fill="#FFFFFF" opacity="0.45" />
          {/* Seated creator silhouette */}
          <ellipse cx="135" cy="390" rx="82" ry="62" fill="#5D3A24" opacity="0.9" />
          <ellipse cx="135" cy="336" rx="56" ry="60" fill="#182034" />
          <circle cx="135" cy="240" r="34" fill="#C89274" />
          <path d="M100 236 C100 198, 170 198, 170 236 C170 218, 102 218, 100 236 Z" fill="#1A1514" />
        </svg>
      )}

      {(theme === "ai-depth" || theme === "ai-person") && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {/* Giant behind-subject kinetic typography */}
          <div className="absolute inset-x-3 top-14 text-center leading-[0.86] opacity-90">
            <p className="display-num text-white/25 text-[44px] tracking-wide uppercase">
              {headline.split(" ").slice(0, 2).join(" ")}
            </p>
            <p className="display-num text-[#7FA6FF]/55 text-[52px] tracking-wide uppercase">
              {headline.split(" ").slice(2).join(" ") || "NOW"}
            </p>
          </div>
          {/* Foreground cutout silhouette */}
          <svg viewBox="0 0 270 480" className="relative z-10 w-full h-full" aria-hidden="true">
            <circle cx="135" cy="245" r="30" fill="#2A344D" stroke="#A7BFFF" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M84 375 C84 300, 186 300, 186 375 L176 460 L94 460 Z" fill="#0B1124" stroke="#7FA6FF" strokeOpacity="0.4" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* Subtle top and bottom legibility scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,11,30,0.45) 0%, transparent 32%, transparent 56%, rgba(6,11,30,0.88) 100%)",
        }}
      />

      {/* Corner Tag Pill */}
      {tag && (
        <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-tight text-white bg-[#030610]/70 border border-[#D6E2FF]/25 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2B74FF]" />
          {tag}
        </span>
      )}

      {/* Bottom Kinetic Caption Overlay */}
      <div className="absolute inset-x-3 bottom-3.5 z-20 flex flex-col gap-1.5">
        {theme === "kinetic-red" ? (
          <p className="text-center font-extrabold tracking-tight leading-none text-[#E01F26] text-[24px] drop-shadow-sm">
            {headline}
          </p>
        ) : theme === "talking-head" || theme === "style-copy" ? (
          <div className="mx-auto px-3 py-1.5 rounded-lg bg-black/75 border border-white/15 backdrop-blur-sm">
            <p className="text-[12px] font-bold text-white tracking-tight text-center">
              {headline}{" "}
              <span className="px-1.5 py-0.5 rounded bg-[#0055FF] text-white">
                {subtext.split(" ")[0]}
              </span>
            </p>
          </div>
        ) : (
          <div className="px-2.5 py-2 rounded-xl bg-[#060B1E]/75 border border-white/15 backdrop-blur-md">
            <p
              className={`font-extrabold text-white tracking-tight leading-tight ${
                compact ? "text-[13px]" : "text-[15px]"
              }`}
            >
              {headline}
            </p>
            <p className="text-[11px] text-[#A7BFFF] font-medium mt-0.5 truncate">
              {subtext}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
