import React from "react";

export type IconName =
  | "stopwatch"
  | "cursor"
  | "lifebuoy"
  | "download"
  | "gridCheck"
  | "chatPlus"
  | "phonePlay"
  | "wipeArrows"
  | "quote"
  | "filmSlash"
  | "scissors"
  | "clock"
  | "textLines"
  | "wand"
  | "lock"
  | "chat"
  | "playRect"
  | "spark"
  | "checkCircle"
  | "phone"
  | "layers"
  | "briefcase"
  | "filmstrip"
  | "monitor"
  | "bolt"
  | "dollar"
  | "globe"
  | "storefront"
  | "chartArrow"
  | "redX"
  | "zoomPlus"
  | "waveform"
  | "dualPhone"
  | "sparkles"
  | "videoBox"
  | "downArrow"
  | "shield"
  | "dollarCircle"
  | "book"
  | "playCircle"
  | "users"
  | "cpu";

interface IconProps {
  name: IconName;
  className?: string;
}

export function AimIcon({ name, className = "w-5 h-5" }: IconProps) {
  switch (name) {
    case "stopwatch":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12.5" r="8.3" />
          <path d="M12 8v4.7l3.1 1.9M9.5 2.5h5" />
        </svg>
      );
    case "cursor":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5 3.5l13.5 6.2-5.6 1.9-1.9 5.6z" />
          <path d="M14.5 14.5l5 5" />
        </svg>
      );
    case "lifebuoy":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" />
          <circle cx="12" cy="12" r="3.4" />
          <path d="M5.8 5.8l3.8 3.8M14.4 14.4l3.8 3.8M18.2 5.8l-3.8 3.8M9.6 14.4l-3.8 3.8" />
        </svg>
      );
    case "download":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3.5v10.5M7.5 9.8l4.5 4.5 4.5-4.5" />
          <path d="M4.5 15.5v2.5a2.5 2.5 0 0 0 2.5 2.5h10a2.5 2.5 0 0 0 2.5-2.5v-2.5" />
        </svg>
      );
    case "gridCheck":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
          <path d="M14.2 17.2l2.3 2.3 4-4.3" />
        </svg>
      );
    case "chatPlus":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3.5 6.5A2.5 2.5 0 0 1 6 4h10.5A2.5 2.5 0 0 1 19 6.5V13a2.5 2.5 0 0 1-2.5 2.5H10.5L6.5 19v-3.5H6A2.5 2.5 0 0 1 3.5 13z" />
          <path d="M7.5 8.3h7.5M7.5 11.5h4.6" />
          <path d="M20.5 17.5v4M18.5 19.5h4" strokeWidth="1.9" />
        </svg>
      );
    case "phonePlay":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="4.5" y="3" width="11.5" height="18" rx="2.9" />
          <path d="M8.7 9.2v5.6l4.5-2.8z" fill="currentColor" />
          <path d="M19.6 2.8l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" fill="currentColor" stroke="none" />
          <path d="M19.4 12.6l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "wipeArrows":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
        </svg>
      );
    case "quote":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M7.5 7.5C5.6 8.4 4.5 10.1 4.5 12.5v4h5v-5H7c0-1.4.7-2.3 2-2.9z" />
          <path d="M16.5 7.5c-1.9.9-3 2.6-3 5v4h5v-5H16c0-1.4.7-2.3 2-2.9z" />
        </svg>
      );
    case "filmSlash":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="2.2" />
          <path d="M7.5 6v12M16.5 6v12" />
          <path d="M3.5 3.5l17 17" />
        </svg>
      );
    case "scissors":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="6" cy="7" r="2.5" />
          <circle cx="6" cy="17" r="2.5" />
          <path d="M8.2 8.4L20 18M8.2 15.6L20 6" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case "textLines":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 7h16M4 12h10M4 17h6" />
        </svg>
      );
    case "wand":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4.5 19.5L15 9" />
          <path d="M14 3.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
          <path d="M19 11l.6 1.2 1.2.6-1.2.6-.6 1.2-.6-1.2-1.2-.6 1.2-.6z" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="5" y="11" width="14" height="9.5" rx="2.2" />
          <path d="M8.5 11V8a3.8 3.8 0 0 1 7.2-1.7" />
          <path d="M12 14.8v2" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 5h16v11H9.5L4 20z" />
          <path d="M8 9h8M8 12.3h5" />
        </svg>
      );
    case "playRect":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M10 9.3v5.4l4.7-2.7z" fill="currentColor" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill="currentColor" />
        </svg>
      );
    case "checkCircle":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M8 12.3l2.8 2.8L16.2 9.5" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="3" />
          <path d="M10.5 9.2v5.6l4.6-2.8z" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3l8 4.5-8 4.5-8-4.5z" />
          <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2.5" />
          <path d="M8.5 7V5.5A2.5 2.5 0 0 1 11 3h2a2.5 2.5 0 0 1 2.5 2.5V7M3 12.5h18" />
        </svg>
      );
    case "filmstrip":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21" />
        </svg>
      );
    case "monitor":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="13" rx="2.5" />
          <path d="M10 8.2v4.6l4.2-2.3zM8 21h8M12 17v4" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M13 2.5L4.5 13.5H11L10 21.5l8.5-11H12z" />
        </svg>
      );
    case "dollar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3v18" />
          <path d="M16.5 7.5c-.6-1.4-2.3-2.3-4.5-2.3-2.7 0-4.5 1.3-4.5 3.3 0 4.5 9.5 2.3 9.5 7 0 2-2 3.4-4.9 3.4-2.3 0-4.2-1-4.9-2.6" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17" />
          <path d="M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5C9.5 17.9 8.4 15.1 8.4 12S9.5 6.1 12 3.5z" />
        </svg>
      );
    case "storefront":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 9l1.5-4.5h13L20 9" />
          <path d="M4 9h16v2.5a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0 2.7 2.7 0 0 1-5.3 0z" />
          <path d="M5.5 13.5V20h13v-6.5" />
        </svg>
      );
    case "chartArrow":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 18l5-5 4 3 7-8" />
          <path d="M15 8h5v5" />
        </svg>
      );
    case "redX":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M7 7l10 10M17 7L7 17" />
        </svg>
      );
    case "zoomPlus":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={className} aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5M10.5 8v5M8 10.5h5" />
        </svg>
      );
    case "waveform":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3 12h1.5M6.5 8v8M10 4.5v15M13.5 7.5v9M17 10v4M20.5 11.2v1.6" />
        </svg>
      );
    case "dualPhone":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3.5" y="5" width="8" height="14" rx="2.2" />
          <rect x="12.5" y="5" width="8" height="14" rx="2.2" />
          <path d="M6.3 10.3v3.4l2.7-1.7z" fill="currentColor" stroke="none" />
          <path d="M15.3 10.3v3.4l2.7-1.7z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "sparkles":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
          <path d="M19 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
        </svg>
      );
    case "videoBox":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="14" rx="3" />
          <path d="M10.5 9.5v5l4.5-2.5z" />
        </svg>
      );
    case "downArrow":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 5v14M5.5 12.5 12 19l6.5-6.5" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3l7 2.8v5.4c0 4.3-2.9 7.6-7 9.3-4.1-1.7-7-5-7-9.3V5.8z" />
          <path d="M8.8 12.2l2.3 2.3 4.2-4.4" />
        </svg>
      );
    case "dollarCircle":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M12 7v10M9.5 9.4c0-1 1-1.8 2.5-1.8s2.5.8 2.5 1.8c0 2.6-5 1.6-5 4.3 0 1 1 1.8 2.5 1.8s2.5-.8 2.5-1.8" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v17H7.5A2.5 2.5 0 0 0 5 21.5z" />
          <path d="M5 21.5A2.5 2.5 0 0 1 7.5 19H19v3H7.5A2.5 2.5 0 0 1 5 21.5zM9 7h6M9 10.5h4" />
        </svg>
      );
    case "playCircle":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M10 8.3v7.4l6-3.7z" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
          <path d="M16 5.2a3 3 0 0 1 0 5.6" />
          <path d="M17.5 14.3c1.7.6 2.8 2.2 3.1 4.7" />
        </svg>
      );
    case "cpu":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2.5" />
          <path d="M9.5 9.5h5v5h-5zM9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" />
        </svg>
      );
  }
}

export function BrandLockup({ dark = false }: { dark?: boolean }) {
  const ink = dark ? "#FFFFFF" : "#0A1228";
  const divider = dark ? "rgba(255,255,255,0.28)" : "rgba(10,18,40,0.25)";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span className="w-[30px] h-[30px] rounded-[8px] bg-[#060B1E] flex items-center justify-center shadow-[0_2px_10px_rgba(0,85,255,0.28)] border border-white/15 shrink-0">
        <svg viewBox="0 0 28 28" className="w-[18px] h-[18px]" aria-hidden="true">
          <defs>
            <linearGradient id="aim-mark-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6BA5FF" />
              <stop offset="100%" stopColor="#0055FF" />
            </linearGradient>
          </defs>
          <path
            d="M14 4L23.5 22.5H19L16.9 18.2H11.1L9 22.5H4.5L14 4Z"
            fill="none"
            stroke="url(#aim-mark-g)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M10.5 15.8L18.5 11.2" stroke="#A7BFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </span>
      <span
        className="text-[13px] font-semibold tracking-[0.28em] uppercase leading-none"
        style={{ color: ink }}
      >
        AIMPACT
      </span>
      <span className="w-px h-[18px]" style={{ backgroundColor: divider }} aria-hidden="true" />
      <span
        className="display-num text-[21px] tracking-[0.04em] uppercase leading-none"
        style={{ color: ink }}
      >
        MOTION
      </span>
    </span>
  );
}
