"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLockup } from "@/components/icons/Icons";
import { PrimaryButton, Reveal } from "@/components/ui/MotionPrimitives";
import { DOCS_MODALS, FAQS, type DocModalContent } from "@/data/sections";

interface FaqAndFooterSectionsProps {
  onOpenDocModal: (doc: DocModalContent) => void;
  onOpenPlaybook: () => void;
}

export function FaqAndFooterSections({
  onOpenDocModal,
  onOpenPlaybook,
}: FaqAndFooterSectionsProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0]));

  const toggleFaq = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const allExpanded = openIndices.size === FAQS.length;

  return (
    <>
      {/* #faq (#E7ECF5 band) */}
      <section id="faq" className="sec band-alt">
        <div className="wrap max-w-[840px]">
          <Reveal className="text-center max-w-[38ch] mx-auto mb-8">
            <h2 className="h2 text-[#0A1228]">
              Every question you’re about to ask. <em>Answered.</em>
            </h2>
          </Reveal>

          <div className="flex justify-end mb-3">
            <button
              type="button"
              onClick={() =>
                setOpenIndices(
                  allExpanded
                    ? new Set([0])
                    : new Set(FAQS.map((_, i) => i))
                )
              }
              className="text-[12.5px] font-bold text-[#0047D6] hover:underline cursor-pointer"
            >
              {allExpanded ? "Collapse all" : `Expand all ${FAQS.length} answers`}
            </button>
          </div>

          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndices.has(idx);
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#0A1228]/11 rounded-[16px] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15.5px] font-bold text-[#0A1228]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[16px] font-bold shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0A1228] text-white"
                          : "bg-[#F1F4FA] text-[#0A1228]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-[14.5px] leading-relaxed text-[#4B5672] border-t border-[#0A1228]/6 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Dark CTA Stage */}
      <section className="sec bg-[#0A1228] text-white dark-surface text-center">
        <div className="wrap max-w-[780px] flex flex-col items-center">
          <Reveal>
            <h2 className="h2 text-white">
              The world is scrolling.{" "}
              <em>Give it something to stop for. Tonight.</em>
            </h2>
            <p className="mt-5 text-[16.5px] leading-relaxed text-[#B9C4E0] max-w-[60ch] mx-auto">
              Imagine opening your page and seeing the feed you always pictured. Your brand, finally visible. Your ideas, finally real. Your evenings, finally yours. 54 unlocked Claude Skills, ready-made prompts, Playbook index, and clean modular code — zero paywalls, zero tracking, 100% yours to customize.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <PrimaryButton href="#skills" size="lg">
                Browse All 54 Unlocked Skills
              </PrimaryButton>
              <button
                type="button"
                onClick={onOpenPlaybook}
                className="h-[68px] px-6 rounded-[18px] bg-white/10 hover:bg-white/18 border border-white/20 text-white font-semibold text-[15px] transition-colors cursor-pointer"
              >
                Open Playbook Viewer
              </button>
            </div>
            <p className="mt-4 text-[12.5px] text-[#8E9ABB]">
              Open-Source MIT Edition · Zero tracking scripts · Instant copy-paste access
            </p>
            <p className="mt-8 kicker text-white">
              Don’t just watch the digital world.{" "}
              <span className="it">Build your place in it.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060B1E] text-[#8E9ABB] py-12 pb-24 md:pb-14 border-t border-white/10">
        <div className="wrap max-w-[960px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-7 border-b border-white/10">
            <BrandLockup dark />
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[11.5px] font-semibold text-[#A7BFFF]">
              MIT Open-Source · 100% Paywall-Free · Zero Trackers
            </span>
          </div>

          <div className="mt-6 space-y-3 text-[12.5px] leading-relaxed text-[#8E9ABB]">
            <p>
              This open-source project is an independent, clean implementation inspired by the layout of AIMPACT MOTION and is not affiliated with, endorsed by, or sponsored by Anthropic. Claude is a trademark of Anthropic.
            </p>
            <p>
              All video previews and Before & After animations on this site render locally via canvas and vector components with zero external tracking, zero cookies, zero payment gates, and zero analytics scripts. Edit all 54 Skills and copy directly inside{" "}
              <code className="font-mono text-[#A7BFFF]">src/data/</code>.
            </p>
          </div>

          <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12.5px]">
            <div className="flex flex-wrap items-center gap-4">
              {DOCS_MODALS.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onOpenDocModal(doc)}
                  className="text-[#B9C4E0] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  {doc.label}
                </button>
              ))}
            </div>
            <p className="text-[#8E9ABB]">
              Open-Source Reference Edition · MIT License
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Unlocked Action Bar */}
      <div
        className="md:hidden fixed inset-x-0 bottom-0 z-30 p-3 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(242,245,250,0) 0%, rgba(242,245,250,0.95) 36%)",
        }}
      >
        <div className="pointer-events-auto">
          <PrimaryButton href="#skills" className="w-full !h-[52px]">
            Explore 54 Unlocked Skills
          </PrimaryButton>
        </div>
      </div>
    </>
  );
}
