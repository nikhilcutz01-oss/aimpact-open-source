"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "primary" | "dark" | "light" | "ghost";
  size?: "xs" | "sm" | "md";
  className?: string;
}

export function CopyButton({
  text,
  label = "Copy Prompt",
  copiedLabel = "Copied!",
  variant = "dark",
  size = "sm",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const sizeStyles =
    size === "xs"
      ? "h-7 px-2.5 text-[11px] rounded-lg gap-1.5"
      : size === "md"
        ? "h-10 px-4 text-[13px] rounded-xl gap-2"
        : "h-8 px-3 text-[12px] rounded-xl gap-1.5";

  const variantStyles = copied
    ? "bg-[#0F9D58] text-white border-[#0F9D58] shadow-[0_4px_14px_rgba(15,157,88,0.28)]"
    : variant === "primary"
      ? "bg-[#0055FF] hover:bg-[#0047D6] text-white border-[#0055FF] shadow-[0_4px_16px_rgba(0,85,255,0.28)]"
      : variant === "light"
        ? "bg-[#F1F4FA] hover:bg-[#E4EAF7] text-[#0A1228] border-[#0A1228]/15"
        : variant === "ghost"
          ? "bg-white/10 hover:bg-white/20 text-white border-white/20"
          : "bg-[#0A1228] hover:bg-[#14224A] text-white border-[#0A1228]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      className={`inline-flex items-center justify-center font-semibold border transition-all duration-200 cursor-pointer active:scale-95 shrink-0 ${sizeStyles} ${variantStyles} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-1.5"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M4.5 10.5l3.5 3.5 7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{copiedLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-1.5"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-3.5 h-3.5" aria-hidden="true">
              <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
              <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" strokeLinecap="round" />
            </svg>
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
