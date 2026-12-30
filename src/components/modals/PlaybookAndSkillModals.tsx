"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CopyButton } from "@/components/ui/CopyButton";
import type { DocModalContent } from "@/data/sections";
import { ALL_SKILLS, SKILL_CATEGORIES, type VideoSkill } from "@/data/skills";

interface PlaybookModalProps {
  open: boolean;
  onClose: () => void;
  onInspectSkill: (skill: VideoSkill) => void;
}

export function PlaybookModal({
  open,
  onClose,
  onInspectSkill,
}: PlaybookModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const skill04 = ALL_SKILLS.find((s) => s.number === "04") ?? ALL_SKILLS[3];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Inside the Complete Skills Playbook"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#E9EDF5] overflow-y-auto"
        >
          {/* Sticky Dark Modal Header */}
          <div className="sticky top-0 z-20 bg-[#0A1228] text-white border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 shadow-md">
            <div>
              <b className="block text-[15px] sm:text-[17px] font-bold">
                The Complete Skills Playbook (100% Unlocked)
              </b>
              <span className="text-[12px] text-[#A7BFFF]">
                All 4 Playbook Pages · Click any Skill to copy or zoom
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="hidden sm:inline-flex h-9 px-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[12px] font-semibold text-white cursor-pointer"
              >
                {zoomed ? "Zoom 100%" : "Zoom 125%"}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Playbook"
                className="w-9 h-9 rounded-full bg-white/12 hover:bg-white/25 text-white text-[20px] flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>

          {/* 4 Interactive Unlocked Playbook Pages */}
          <div
            className={`mx-auto px-4 sm:px-6 py-8 space-y-8 transition-all ${
              zoomed ? "max-w-[1280px]" : "max-w-[960px]"
            }`}
          >
            {/* PAGE 1 */}
            <article className="bg-white rounded-[24px] p-6 sm:p-9 border border-[#0A1228]/12 shadow-xl">
              <div className="dark-radial rounded-[20px] p-6 sm:p-8 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7FA6FF]">
                  Playbook Page 1 of 4 · Start Here
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                  <span className="display-num text-[52px] leading-none">54</span>
                  <span className="text-[30px] font-extrabold">Skills.</span>
                  <span className="font-serif italic text-[32px] text-[#A7BFFF]">
                    Copy. Paste. Create.
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] text-[#B9C4E0] max-w-[56ch]">
                  Every Skill is one complete workflow and one prompt to paste. Find the video you want, copy its prompt, and paste it into Claude.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["1 Copy a Skill", "2 Pick your style", "3 Paste its prompt"].map((step) => (
                    <span
                      key={step}
                      className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[12px] font-semibold"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0047D6] mb-3">
                  Start Here · Chapter 1
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#F1F4FA] border border-[#0A1228]/8">
                    <span className="text-[11px] font-bold text-[#5A6582]">1.1 · 1:22</span>
                    <p className="font-bold text-[14px] text-[#0A1228] mt-1">
                      Set Up Claude for Video Editing
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0A1228] text-white">
                    <span className="text-[11px] font-bold text-[#7FA6FF]">1.3 · ~2 min</span>
                    <p className="font-bold text-[14px] mt-1">
                      Install all 54 Skills
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F1F4FA] border border-[#0A1228]/8">
                    <span className="text-[11px] font-bold text-[#5A6582]">1.4 · 1:42</span>
                    <p className="font-bold text-[14px] text-[#0A1228] mt-1">
                      Save Credits and Get More From Claude
                    </p>
                  </div>
                </div>
              </div>

              {/* Chapter 2 Rows */}
              <PlaybookCategoryBlock
                categoryId="essential-editing"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
            </article>

            {/* PAGE 2 */}
            <article className="bg-white rounded-[24px] p-6 sm:p-9 border border-[#0A1228]/12 shadow-xl space-y-7">
              <div className="flex items-center justify-between border-b border-[#0A1228]/10 pb-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0047D6]">
                  Playbook Page 2 of 4 · Chapters 3, 4 & 5
                </span>
              </div>
              <PlaybookCategoryBlock
                categoryId="talking-head-youtube"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
              <PlaybookCategoryBlock
                categoryId="faceless-ai"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
              <PlaybookCategoryBlock
                categoryId="ads-commercial"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
            </article>

            {/* PAGE 3 */}
            <article className="bg-white rounded-[24px] p-6 sm:p-9 border border-[#0A1228]/12 shadow-xl space-y-7">
              <div className="flex items-center justify-between border-b border-[#0A1228]/10 pb-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0047D6]">
                  Playbook Page 3 of 4 · Chapters 6, 7 & 8
                </span>
              </div>
              <PlaybookCategoryBlock
                categoryId="3d-motion"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
              <PlaybookCategoryBlock
                categoryId="content-growth"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
              <PlaybookCategoryBlock
                categoryId="freelancing-clients"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
            </article>

            {/* PAGE 4 */}
            <article className="bg-white rounded-[24px] p-6 sm:p-9 border border-[#0A1228]/12 shadow-xl space-y-7">
              <div className="flex items-center justify-between border-b border-[#0A1228]/10 pb-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0047D6]">
                  Playbook Page 4 of 4 · Bonus Skills & Prompt Card Example
                </span>
              </div>
              <PlaybookCategoryBlock
                categoryId="bonus-advanced"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />
              <PlaybookCategoryBlock
                categoryId="bonus-real-estate"
                onInspectSkill={(s) => {
                  onClose();
                  onInspectSkill(s);
                }}
              />

              {/* Bottom Dark Card from Playbook Page 4 */}
              <div className="dark-radial rounded-[20px] p-6 sm:p-8 text-white grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-6 items-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7FA6FF]">
                    Every skill has one page like this
                  </p>
                  <h4 className="mt-2 text-[22px] sm:text-[26px] font-extrabold">
                    You never start from a blank page.
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#B9C4E0]">
                    <li>
                      <strong className="text-white">What it makes:</strong> {skill04.summary}
                    </li>
                    <li>
                      <strong className="text-white">What you give Claude:</strong>{" "}
                      {skill04.whatYouGiveClaude}
                    </li>
                    <li>
                      <strong className="text-white">The prompt to paste:</strong> Copy directly on the right.
                    </li>
                  </ul>
                </div>

                <div className="rounded-[16px] bg-[#060B1E] border border-white/15 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7FA6FF]">
                      Starting Prompt
                    </span>
                    <CopyButton
                      text={skill04.prompt}
                      label="Copy"
                      variant="primary"
                      size="xs"
                    />
                  </div>
                  <p className="font-mono text-[12.5px] leading-relaxed text-[#E9EDFA]">
                    {skill04.prompt}
                  </p>
                  <p className="mt-3 pt-2.5 border-t border-white/10 text-[11px] text-[#8E9ABB]">
                    Skill 04 · Raw Clip to Finished Short
                  </p>
                </div>
              </div>
            </article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PlaybookCategoryBlock({
  categoryId,
  onInspectSkill,
}: {
  categoryId: string;
  onInspectSkill: (skill: VideoSkill) => void;
}) {
  const cat = SKILL_CATEGORIES.find((c) => c.id === categoryId);
  const items = ALL_SKILLS.filter((s) => s.categoryId === categoryId);
  if (!cat) return null;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="text-[17px] font-extrabold text-[#0A1228]">{cat.title}</h4>
        <span className="px-2.5 py-0.5 rounded-full bg-[#0055FF]/10 text-[#0047D6] text-[11px] font-bold uppercase">
          {items.length} {items.length === 1 ? "Skill" : "Skills"} · {cat.lessonSummary}
        </span>
      </div>
      <div className="divide-y divide-[#0A1228]/8 border border-[#0A1228]/10 rounded-xl overflow-hidden">
        {items.map((skill) => (
          <div
            key={skill.id}
            className="p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-[#F7F9FE]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="text-[12px] font-extrabold text-[#0047D6] shrink-0">
                  {skill.number}
                </span>
                <p className="text-[13.5px] font-bold text-[#0A1228] truncate">
                  {skill.title}
                </p>
              </div>
              <p className="text-[12px] text-[#5A6582] mt-0.5 pl-6">{skill.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0 pl-6 sm:pl-0">
              <CopyButton text={skill.prompt} label="Copy Prompt" variant="primary" size="xs" />
              <button
                type="button"
                onClick={() => onInspectSkill(skill)}
                className="h-7 px-2.5 rounded-lg border border-[#0A1228]/15 text-[11px] font-semibold text-[#0A1228] hover:bg-white cursor-pointer"
              >
                Inspect
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillInspectorModal({
  skill,
  onClose,
  onSelectSkill,
}: {
  skill: VideoSkill | null;
  onClose: () => void;
  onSelectSkill: (skill: VideoSkill) => void;
}) {
  useEffect(() => {
    if (!skill) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skill, onClose]);

  const idx = skill ? ALL_SKILLS.findIndex((s) => s.id === skill.id) : -1;
  const prevSkill = idx > 0 ? ALL_SKILLS[idx - 1] : null;
  const nextSkill = idx >= 0 && idx < ALL_SKILLS.length - 1 ? ALL_SKILLS[idx + 1] : null;

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Skill ${skill.number}: ${skill.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#060B1E]/75 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] rounded-[24px] bg-white border border-[#0A1228]/15 shadow-2xl overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="bg-[#0A1228] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-[#0055FF] text-white text-[12px] font-extrabold shrink-0">
                  {skill.number}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#7FA6FF] truncate">
                    {skill.categoryLabel} · {skill.lesson} ({skill.duration})
                  </p>
                  <h3 className="text-[16px] sm:text-[18px] font-bold text-white truncate">
                    {skill.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[#F1F4FA] border border-[#0A1228]/8">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0047D6]">
                    What it makes
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#0A1228]">{skill.summary}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#F1F4FA] border border-[#0A1228]/8">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0047D6]">
                    What you give Claude
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#0A1228]">
                    {skill.whatYouGiveClaude}
                  </p>
                </div>
              </div>

              {/* Prompt Card */}
              <div className="rounded-2xl bg-[#0A1228] text-white p-5">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7FA6FF]">
                    Ready-to-Paste Prompt
                  </span>
                  <CopyButton
                    text={skill.prompt}
                    label="Copy Prompt"
                    variant="primary"
                    size="sm"
                  />
                </div>
                <p className="font-mono text-[13px] leading-relaxed text-[#E9EDFA]">
                  {skill.prompt}
                </p>
              </div>

              {/* Full SKILL.md Template */}
              <div className="rounded-2xl border border-[#0A1228]/12 bg-[#F8FAFD] overflow-hidden">
                <div className="px-4 py-3 bg-[#F1F4FA] border-b border-[#0A1228]/10 flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[#0A1228]">
                    .agents/skills/{skill.slug}/SKILL.md
                  </span>
                  <CopyButton
                    text={skill.skillMarkdown}
                    label="Copy SKILL.md"
                    copiedLabel="Code Copied!"
                    variant="dark"
                    size="xs"
                  />
                </div>
                <pre className="p-4 font-mono text-[12px] leading-relaxed text-[#0A1228] whitespace-pre-wrap max-h-[260px] overflow-y-auto">
                  {skill.skillMarkdown}
                </pre>
              </div>

              {/* Footer Prev/Next */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  disabled={!prevSkill}
                  onClick={() => prevSkill && onSelectSkill(prevSkill)}
                  className="px-3.5 py-2 rounded-xl border border-[#0A1228]/15 text-[13px] font-semibold text-[#0A1228] disabled:opacity-35 hover:bg-[#F1F4FA] cursor-pointer disabled:cursor-not-allowed"
                >
                  ← {prevSkill ? `Skill ${prevSkill.number}` : "Start"}
                </button>
                <button
                  type="button"
                  disabled={!nextSkill}
                  onClick={() => nextSkill && onSelectSkill(nextSkill)}
                  className="px-3.5 py-2 rounded-xl border border-[#0A1228]/15 text-[13px] font-semibold text-[#0A1228] disabled:opacity-35 hover:bg-[#F1F4FA] cursor-pointer disabled:cursor-not-allowed"
                >
                  {nextSkill ? `Skill ${nextSkill.number}` : "End"} →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DocInfoModal({
  doc,
  onClose,
}: {
  doc: DocModalContent | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [doc, onClose]);

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={doc.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#060B1E]/75 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] rounded-[22px] bg-white border border-[#0A1228]/15 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#0A1228] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-[18px] font-bold">{doc.title}</h3>
                <p className="text-[12px] text-[#A7BFFF]">{doc.updated}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-6 space-y-4">
              {doc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="text-[15px] font-bold text-[#0A1228]">{sec.heading}</h4>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="mt-1.5 text-[14px] text-[#4B5672] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
