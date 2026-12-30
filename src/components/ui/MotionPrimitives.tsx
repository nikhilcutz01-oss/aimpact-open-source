"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #0055FF 0%, #A7BFFF 100%)",
      }}
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = "", delay = 0, y = 14 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PrimaryButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PrimaryButton({
  href = "#skills",
  onClick,
  children,
  size = "md",
  className = "",
}: PrimaryButtonProps) {
  const sizeClass = size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : "";

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`btn-primary ${sizeClass} ${className}`}>
        <span>{children}</span>
        <span className="arr" aria-hidden="true">
          →
        </span>
      </button>
    );
  }

  return (
    <a href={href} className={`btn-primary ${sizeClass} ${className}`}>
      <span>{children}</span>
      <span className="arr" aria-hidden="true">
        →
      </span>
    </a>
  );
}
