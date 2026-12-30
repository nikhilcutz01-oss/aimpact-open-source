"use client";

import React, { useCallback, useState } from "react";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import {
  HowItWorksSection,
  SafeIntroSection,
} from "@/components/sections/SafeAndHowSections";
import { SkillsShowcaseSection } from "@/components/sections/SkillsShowcaseSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { TransformAndStorySections } from "@/components/sections/TransformStoryLessFirstSections";
import { WhoAndRealEstateSections } from "@/components/sections/WhoAndRealEstateSections";
import { BuildWhyMoneySections } from "@/components/sections/BuildWhyMoneySections";
import { SavingsCarouselAndCalculator } from "@/components/sections/SavingsCarouselAndCalculator";
import { ServicesAndStudioSections } from "@/components/sections/ServicesAndStudioSections";
import { InsidePlaybookSection } from "@/components/sections/InsidePlaybookSection";
import { TrustAndStackSections } from "@/components/sections/TrustAndStackSections";
import { FaqAndFooterSections } from "@/components/sections/FaqAndFooterSections";
import {
  DocInfoModal,
  PlaybookModal,
  SkillInspectorModal,
} from "@/components/modals/PlaybookAndSkillModals";
import {
  ALL_SKILLS,
  type SkillCategoryId,
  type VideoSkill,
} from "@/data/skills";
import type { DocModalContent } from "@/data/sections";

export default function HomePage() {
  const [playbookOpen, setPlaybookOpen] = useState(false);
  const [inspectedSkill, setInspectedSkill] = useState<VideoSkill | null>(null);
  const [activeDoc, setActiveDoc] = useState<DocModalContent | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<
    SkillCategoryId | "all"
  >("all");

  const handleSelectSkillByNumber = useCallback((skillNumber: string) => {
    const found = ALL_SKILLS.find((s) => s.number === skillNumber);
    if (!found) return;
    setActiveCategoryFilter("all");
    setSelectedSkillId(found.id);
    const el = document.getElementById(found.id) ?? document.getElementById("directory");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F5FA] text-[#0A1228]">
      <ScrollProgressBar />
      <Header onOpenPlaybook={() => setPlaybookOpen(true)} />

      <main>
        <HeroSection
          onSelectSkillByNumber={handleSelectSkillByNumber}
          onOpenPlaybook={() => setPlaybookOpen(true)}
        />
        <SafeIntroSection />
        <SkillsShowcaseSection
          selectedSkillId={selectedSkillId}
          onInspectSkill={(skill) => setInspectedSkill(skill)}
          activeCategoryFilter={activeCategoryFilter}
          onChangeCategoryFilter={setActiveCategoryFilter}
        />
        <HowItWorksSection />
        <BeforeAfterSection onSelectSkillByNumber={handleSelectSkillByNumber} />
        <ReviewsSection />
        <TransformAndStorySections />
        <WhoAndRealEstateSections
          onSelectSkillByNumber={handleSelectSkillByNumber}
        />
        <BuildWhyMoneySections onSelectSkillByNumber={handleSelectSkillByNumber} />
        <SavingsCarouselAndCalculator />
        <ServicesAndStudioSections
          onSelectSkillByNumber={handleSelectSkillByNumber}
        />
        <InsidePlaybookSection
          onOpenPlaybook={() => setPlaybookOpen(true)}
          onSelectCategoryFilter={setActiveCategoryFilter}
        />
        <TrustAndStackSections />
        <FaqAndFooterSections
          onOpenDocModal={(doc) => setActiveDoc(doc)}
          onOpenPlaybook={() => setPlaybookOpen(true)}
        />
      </main>

      {/* Unlocked Interactive Modals */}
      <PlaybookModal
        open={playbookOpen}
        onClose={() => setPlaybookOpen(false)}
        onInspectSkill={(skill) => setInspectedSkill(skill)}
      />
      <SkillInspectorModal
        skill={inspectedSkill}
        onClose={() => setInspectedSkill(null)}
        onSelectSkill={(skill) => setInspectedSkill(skill)}
      />
      <DocInfoModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </div>
  );
}
