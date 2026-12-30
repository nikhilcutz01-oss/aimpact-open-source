"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CopyButton } from "@/components/ui/CopyButton";
import { ReelPreview } from "@/components/ui/ReelPreview";
import { Reveal } from "@/components/ui/MotionPrimitives";
import {
  ALL_SKILLS,
  FEATURED_EXAMPLES,
  SKILL_CATEGORIES,
  type SkillCategoryId,
  type VideoSkill,
} from "@/data/skills";

interface SkillsShowcaseSectionProps {
  selectedSkillId: string | null;
  onInspectSkill: (skill: VideoSkill) => void;
  activeCategoryFilter: SkillCategoryId | "all";
  onChangeCategoryFilter: (cat: SkillCategoryId | "all") => void;
}

export function SkillsShowcaseSection({
  selectedSkillId,
  onInspectSkill,
  activeCategoryFilter,
  onChangeCategoryFilter,
}: SkillsShowcaseSectionProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(
    selectedSkillId
  );

  const activeExample = FEATURED_EXAMPLES[activeTabIdx];
  const linkedFeaturedSkill = useMemo(
    () =>
      ALL_SKILLS.find((s) => s.number === activeExample.skillNumber) ??
      ALL_SKILLS[0],
    [activeExample.skillNumber]
  );

  const effectiveExpandedId = selectedSkillId ?? expandedSkillId;

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SKILLS.filter((skill) => {
      const catMatch =
        activeCategoryFilter === "all" ||
        skill.categoryId === activeCategoryFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        skill.number.toLowerCase().includes(q) ||
        skill.title.toLowerCase().includes(q) ||
        skill.summary.toLowerCase().includes(q) ||
        skill.prompt.toLowerCase().includes(q) ||
        skill.tags.some((t) => t.toLowerCase().includes(q)) ||
        skill.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [activeCategoryFilter, searchQuery]);

  const prevTab = () =>
    setActiveTabIdx(
      (prev) => (prev - 1 + FEATURED_EXAMPLES.length) % FEATURED_EXAMPLES.length
    );
  const nextTab = () =>
    setActiveTabIdx((prev) => (prev + 1) % FEATURED_EXAMPLES.length);

  return (
    <section id="skills" className="sec">
      <div className="wrap">
        {/* Heading */}
        <Reveal className="text-center max-w-[44ch] mx-auto mb-9 md:mb-12">
          <h2 className="h2 text-[#0A1228]">
            54 Skills. One creative engine. <em>Your whole studio.</em>
          </h2>
          <p className="lede mt-3.5">
            49 core Claude Skills + 5 Real Estate Skills, each built for one
            finished result. Search, filter, inspect, and copy-paste freely.
          </p>
        </Reveal>

        {/* 5 Featured Showcase Tabs */}
        <div
          role="tablist"
          aria-label="Featured video skill examples"
          className="flex items-center md:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6"
        >
          {FEATURED_EXAMPLES.map((ex, idx) => {
            const active = idx === activeTabIdx;
            return (
              <button
                key={ex.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTabIdx(idx)}
                className={`px-4 py-2.5 rounded-full text-[13.5px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? "bg-[#0A1228] text-white border-[#0A1228] shadow-[0_8px_20px_-8px_rgba(10,18,40,0.45)]"
                    : "bg-white text-[#4B5672] border-[#0A1228]/12 hover:border-[#0A1228]/35 hover:text-[#0A1228]"
                }`}
              >
                {ex.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Split Featured Card with Prev/Next */}
        <div className="relative max-w-[1040px] mx-auto">
          <button
            type="button"
            onClick={prevTab}
            aria-label="Previous example"
            className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white items-center justify-center shadow-[0_10px_24px_-6px_rgba(0,85,255,0.6)] transition-transform hover:scale-108 cursor-pointer"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={nextTab}
            aria-label="Next example"
            className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0055FF] hover:bg-[#0047D6] text-white items-center justify-center shadow-[0_10px_24px_-6px_rgba(0,85,255,0.6)] transition-transform hover:scale-108 cursor-pointer"
          >
            ›
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeExample.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              className="card-surface p-5 sm:p-7 md:p-8 grid grid-cols-1 md:grid-cols-[270px_1fr] gap-6 md:gap-9 items-center"
            >
              {/* Left 9:16 Live Preview */}
              <div className="mx-auto md:mx-0 w-[230px] sm:w-[260px] md:w-full aspect-[9/16] rounded-[18px] overflow-hidden border border-[#0A1228]/15 shadow-[0_22px_45px_-24px_rgba(10,18,40,0.45)]">
                <ReelPreview
                  theme={linkedFeaturedSkill.previewVariant}
                  headline={activeExample.previewTitle}
                  subtext={activeExample.previewSubtitle}
                  tag={activeExample.badge}
                />
              </div>

              {/* Right Content + Copy Actions */}
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] bg-[#0055FF]/10 text-[#0047D6]">
                    Skill {activeExample.skillNumber}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F1F4FA] text-[#4B5672] border border-[#0A1228]/10">
                    {linkedFeaturedSkill.lesson} · {linkedFeaturedSkill.duration}
                  </span>
                </div>

                <h3 className="hidden md:block text-[28px] lg:text-[32px] font-extrabold tracking-tight leading-[1.12] text-[#0A1228]">
                  {activeExample.desktopHeading}
                </h3>
                <h3 className="md:hidden text-[24px] font-extrabold tracking-tight leading-[1.15] text-[#0A1228]">
                  {activeExample.mobileHeading}
                </h3>

                <p className="mt-3.5 text-[16px] leading-relaxed text-[#4B5672]">
                  {activeExample.description}
                </p>

                {/* Quoted Copy-Pasteable Prompt Recipe */}
                <div className="mt-5 p-4 rounded-[16px] bg-[#F1F4FA] border border-[#0A1228]/10">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A6582]">
                      Starting Prompt (Unlocked)
                    </span>
                    <CopyButton
                      text={linkedFeaturedSkill.prompt}
                      label="Copy Prompt"
                      variant="primary"
                      size="xs"
                    />
                  </div>
                  <p className="text-[14px] sm:text-[15px] font-medium text-[#0A1228] leading-snug">
                    “{activeExample.prompt}”
                  </p>
                </div>

                {/* Chips & Action Links */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1.5 rounded-full text-[12px] font-semibold bg-[#F1F4FA] text-[#0A1228] border border-[#0A1228]/10">
                    1 Claude Skill
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-[12px] font-semibold bg-[#F1F4FA] text-[#0A1228] border border-[#0A1228]/10">
                    1 starting prompt
                  </span>
                  <CopyButton
                    text={linkedFeaturedSkill.skillMarkdown}
                    label="Copy SKILL.md"
                    copiedLabel="SKILL.md Copied!"
                    variant="light"
                    size="sm"
                  />
                  <button
                    type="button"
                    onClick={() => onInspectSkill(linkedFeaturedSkill)}
                    className="ml-auto inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0047D6] hover:text-[#0055FF] cursor-pointer"
                  >
                    <span>Inspect full Skill template</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                {/* Mobile Prev/Next */}
                <div className="mt-4 flex md:hidden items-center justify-between pt-3 border-t border-[#0A1228]/10">
                  <button
                    type="button"
                    onClick={prevTab}
                    className="w-9 h-9 rounded-full bg-[#0055FF] text-white font-bold flex items-center justify-center"
                    aria-label="Previous example"
                  >
                    ‹
                  </button>
                  <span className="text-[12px] font-semibold text-[#5A6582]">
                    {activeTabIdx + 1} / {FEATURED_EXAMPLES.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextTab}
                    className="w-9 h-9 rounded-full bg-[#0055FF] text-white font-bold flex items-center justify-center"
                    aria-label="Next example"
                  >
                    ›
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-7 text-center text-[17px] font-medium text-[#4B5672]">
          Just 5 examples.{" "}
          <strong className="font-bold text-[#0A1228]">
            54 unlocked Claude Skills.
          </strong>{" "}
          <em className="font-serif italic text-[#0047D6] text-[1.12em]">
            Every one is copy-paste.
          </em>
        </p>

        {/* Complete Searchable & Filterable 54-Skill Directory (100% Unlocked) */}
        <div
          id="directory"
          className="mt-10 card-surface p-5 sm:p-7 md:p-8 max-w-[1140px] mx-auto"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#0A1228]/10">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-[#0055FF]/10 text-[#0047D6]">
                100% Unlocked Directory · Edit in src/data/skills.ts
              </span>
              <h3 className="mt-2.5 text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#0A1228]">
                All 54 Claude Skills & Copy-Paste Prompts
              </h3>
              <p className="text-[14px] text-[#4B5672] mt-1">
                Search by keyword, filter by chapter, copy any prompt or full{" "}
                <code className="font-mono text-[12px] px-1.5 py-0.5 rounded bg-[#F1F4FA]">
                  SKILL.md
                </code>{" "}
                template directly.
              </p>
            </div>

            {/* Live Search + Bulk Export */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative min-w-[250px] sm:w-[290px]">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="w-4 h-4 text-[#5A6582] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="6" />
                  <path d="M13.5 13.5L17 17" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 54 skills (e.g. captions, 3D, villa)..."
                  aria-label="Search all 54 skills"
                  className="w-full h-10 pl-10 pr-3 rounded-xl bg-[#F1F4FA] border border-[#0A1228]/12 text-[13.5px] text-[#0A1228] placeholder:text-[#5A6582] focus:outline-none focus:border-[#0055FF] focus:bg-white transition-colors"
                />
              </div>
              <CopyButton
                text={JSON.stringify(filteredSkills, null, 2)}
                label={`Copy JSON (${filteredSkills.length})`}
                copiedLabel="JSON Copied!"
                variant="light"
                size="md"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            <button
              type="button"
              onClick={() => onChangeCategoryFilter("all")}
              className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                activeCategoryFilter === "all"
                  ? "bg-[#0A1228] text-white border-[#0A1228]"
                  : "bg-[#F1F4FA] text-[#4B5672] border-[#0A1228]/10 hover:text-[#0A1228]"
              }`}
            >
              All Skills ({ALL_SKILLS.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const active = activeCategoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onChangeCategoryFilter(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                    active
                      ? "bg-[#0055FF] text-white border-[#0055FF]"
                      : "bg-[#F1F4FA] text-[#4B5672] border-[#0A1228]/10 hover:text-[#0A1228]"
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="mt-3 flex items-center justify-between text-[12.5px] text-[#5A6582]">
            <span>
              Showing <strong className="text-[#0A1228]">{filteredSkills.length}</strong> of{" "}
              {ALL_SKILLS.length} unlocked skills
            </span>
            {(searchQuery || activeCategoryFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  onChangeCategoryFilter("all");
                }}
                className="font-semibold text-[#0047D6] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* 2-Column Skill Grid */}
          {filteredSkills.length === 0 ? (
            <div className="mt-6 py-12 text-center rounded-2xl bg-[#F1F4FA] border border-[#0A1228]/10">
              <p className="text-[16px] font-bold text-[#0A1228]">
                No skills matched “{searchQuery}”
              </p>
              <p className="text-[14px] text-[#4B5672] mt-1">
                Try searching for captions, podcast, blender, map, saas, or real estate.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredSkills.map((skill) => {
                const isExpanded = effectiveExpandedId === skill.id;
                return (
                  <article
                    key={skill.id}
                    id={skill.id}
                    className={`rounded-[18px] border transition-all p-4 sm:p-5 flex flex-col justify-between ${
                      isExpanded
                        ? "bg-[#F7F9FE] border-[#0055FF]/45 shadow-[0_14px_34px_-18px_rgba(0,85,255,0.3)]"
                        : "bg-white border-[#0A1228]/11 hover:border-[#0A1228]/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="inline-flex items-center justify-center min-w-[38px] h-7 px-2 rounded-lg bg-[#0A1228] text-[#A7BFFF] text-[12px] font-extrabold tracking-wide shrink-0">
                            {skill.number}
                          </span>
                          <span className="text-[11.5px] font-semibold text-[#5A6582] truncate">
                            {skill.lesson} · {skill.duration}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F1F4FA] text-[#4B5672] shrink-0">
                          {skill.categoryLabel.split("—")[0].split(".")[1]?.trim() ??
                            skill.categoryLabel}
                        </span>
                      </div>

                      <h4 className="mt-2.5 text-[15.5px] font-bold text-[#0A1228] leading-snug">
                        {skill.title}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] text-[#4B5672] leading-relaxed">
                        {skill.summary}
                      </p>

                      {/* Ready Prompt Preview */}
                      <div className="mt-3 p-3 rounded-xl bg-[#F1F4FA] border border-[#0A1228]/8">
                        <p className="font-mono text-[12px] text-[#0A1228] leading-relaxed break-words">
                          {skill.prompt}
                        </p>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-3.5 pt-3 border-t border-[#0A1228]/8 flex flex-wrap items-center gap-2">
                      <CopyButton
                        text={skill.prompt}
                        label="Copy Prompt"
                        variant="primary"
                        size="xs"
                      />
                      <CopyButton
                        text={skill.skillMarkdown}
                        label="Copy SKILL.md"
                        copiedLabel="Code Copied!"
                        variant="light"
                        size="xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSkillId((prev) =>
                            prev === skill.id ? null : skill.id
                          )
                        }
                        className="ml-auto text-[12px] font-semibold text-[#0047D6] hover:underline cursor-pointer"
                      >
                        {isExpanded ? "Hide code" : "View SKILL.md"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onInspectSkill(skill)}
                        className="text-[12px] font-semibold text-[#0A1228] hover:text-[#0055FF] cursor-pointer"
                      >
                        Open card ↗
                      </button>
                    </div>

                    {/* Expandable Inline SKILL.md Code View */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 rounded-xl bg-[#0A1228] text-[#E7ECF5] p-3.5 border border-white/10">
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="font-mono text-[11px] text-[#7FA6FF]">
                                .agents/skills/{skill.slug}/SKILL.md
                              </span>
                              <CopyButton
                                text={skill.skillMarkdown}
                                label="Copy Code"
                                variant="ghost"
                                size="xs"
                              />
                            </div>
                            <p className="text-[12px] text-[#B9C4E0] mb-2">
                              <strong className="text-white">Inputs:</strong>{" "}
                              {skill.whatYouGiveClaude}
                            </p>
                            <pre className="font-mono text-[11px] leading-relaxed text-[#E9EDFA] whitespace-pre-wrap overflow-x-auto max-h-[260px]">
                              {skill.skillMarkdown}
                            </pre>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
