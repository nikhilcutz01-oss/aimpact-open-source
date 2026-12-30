import type { IconName } from "@/components/icons/Icons";

export interface NavLinkItem {
  readonly href: string;
  readonly label: string;
}

export interface IconCardItem {
  readonly icon: IconName;
  readonly title: string;
  readonly body: string;
  readonly pill?: string;
}

export interface SimpleCardItem {
  readonly icon: IconName;
  readonly text: string;
}

export interface ReviewItem {
  readonly title: string;
  readonly quote: string;
}

export interface TransformPair {
  readonly was: string;
  readonly now: string;
}

export interface TimelineStep {
  readonly num: number;
  readonly icon: IconName;
  readonly label: string;
  readonly text: string;
}

export interface WhyStackCard {
  readonly id: "m1" | "m2" | "m3" | "m4";
  readonly variant: "light" | "dark";
  readonly titlePrefix: string;
  readonly titleEm: string;
  readonly body: string;
  readonly skillNumber: string;
}

export interface SaveOldWayCard {
  readonly title: string;
  readonly costCopy: string;
  readonly theme: "talking-head" | "ai-depth" | "doc-noir" | "saas-dark";
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface DocModalContent {
  readonly id: "mit-license" | "quickstart" | "customization" | "zero-tracking";
  readonly label: string;
  readonly title: string;
  readonly updated: string;
  readonly sections: readonly {
    readonly heading: string;
    readonly paragraphs: readonly string[];
  }[];
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { href: "#skills", label: "Skills (54)" },
  { href: "#how", label: "How it works" },
  { href: "#proof", label: "Before & After" },
  { href: "#reviews", label: "Reviews" },
  { href: "#inside", label: "Playbook" },
  { href: "#faq", label: "FAQ" },
];

export const SAFE_CARDS: readonly IconCardItem[] = [
  {
    icon: "stopwatch",
    title: "Skip the learning curve.",
    body: "Install once, paste one prompt. Claude cuts, captions and polishes your reel. No complex timeline required.",
    pill: "A system, not homework",
  },
  {
    icon: "cursor",
    title: "Built for total beginners.",
    body: "No coding. No bloated editing software. If you can copy and paste a prompt, you can ship clean video edits.",
    pill: "Copy · Paste · Post",
  },
  {
    icon: "shield",
    title: "100% open-source & unlocked.",
    body: "Zero paywalls, zero login gates, zero tracking scripts. Every single Skill, Playbook page, and prompt template is immediately open to inspect and copy.",
    pill: "MIT License · $0 Forever",
  },
];

export const HOW_STEPS: readonly {
  readonly icon: IconName;
  readonly title: string;
  readonly sub: string;
}[] = [
  { icon: "download", title: "Copy", sub: "any of the 54 Skills" },
  { icon: "gridCheck", title: "Choose", sub: "your reel style" },
  { icon: "chatPlus", title: "Paste", sub: "the prompt into Claude" },
  { icon: "phonePlay", title: "Publish", sub: "review, adjust, post" },
];

export const REVIEWS: readonly ReviewItem[] = [
  {
    title: "The results",
    quote: "“it copied the captions the zooms the cuts EVERYTHING on my footage”",
  },
  {
    title: "Time saved",
    quote:
      "“a reel that took me 4 hours last week was done in 20 min. went to the gym in between lol”",
  },
  {
    title: "The Skills just get it",
    quote:
      "“what I like most is I'm not burning my Claude limits anymore. before I wasted half my usage going back and forth explaining what I want, now I paste the prompt and it gets it first try”",
  },
  {
    title: "Easy to learn",
    quote:
      "“Most I like that the lessons are short and clear, I just do one step after the other and it works. I am not technical at all so this was very important for me”",
  },
  {
    title: "Easy to follow",
    quote:
      "“Honestly, the workflow is amazing! It’s really easy to follow and put into practice. Every Skill is concise and focused on real output without any long or unnecessary explanations.”",
  },
  {
    title: "It does the heavy lifting",
    quote:
      "“It handles most of the work and gives me a solid foundation. I still make some tweaks myself, but it makes the whole process so much easier.”",
  },
  {
    title: "Consistent studio quality",
    quote:
      "“Having structured prompts and reusable templates means every video has crisp pacing, clean typography, and balanced sound without rebuilding timelines from scratch.”",
  },
  {
    title: "Works on an older laptop",
    quote:
      "“it runs on my old laptop. renders a bit slower but it works, i was scared i needed a new pc for this”",
  },
];

export const TRANSFORM_PAIRS: readonly TransformPair[] = [
  {
    was: "Consuming other people’s content",
    now: "Publishing to your own audience",
  },
  {
    was: "Waiting on an editor",
    now: "Running your own production",
  },
  {
    was: "Ideas that never get posted",
    now: "Ideas that become real content",
  },
  {
    was: "Watching others build brands",
    now: "Building yours",
  },
];

export const STORY_CRAFTS: readonly string[] = [
  "Editing",
  "motion",
  "captions",
  "sound",
  "ads",
  "3D",
];

export const LESS_PAIN_POINTS: readonly SimpleCardItem[] = [
  {
    icon: "filmSlash",
    text: "Great ideas die in your notes app because making the video feels like a second job.",
  },
  {
    icon: "scissors",
    text: "You lose your evenings to a timeline instead of living your life.",
  },
  {
    icon: "clock",
    text: "Others post daily. You post when you “find the time.”",
  },
  {
    icon: "textLines",
    text: "Your work is better than the content that shows it.",
  },
  {
    icon: "wand",
    text: "You pay editors, wait days, then pay for revisions.",
  },
  {
    icon: "lock",
    text: "You wait on someone else’s schedule to show your own vision to the world.",
  },
];

export const FIRST_TIMELINE_STEPS: readonly TimelineStep[] = [
  {
    num: 1,
    icon: "lock",
    label: "Monday morning",
    text: "An idea. You open Claude.",
  },
  {
    num: 2,
    icon: "download",
    label: "By lunch",
    text: "A finished, studio-grade video.",
  },
  {
    num: 3,
    icon: "chat",
    label: "By evening",
    text: "It’s live. Your evening is still yours.",
  },
  {
    num: 4,
    icon: "playRect",
    label: "Every week, for a year",
    text: "That’s how a brand gets built.",
  },
];

export const REAL_ESTATE_CHECKLIST: readonly string[] = [
  "Cinematic luxury property tours",
  "Professional listing reels",
  "3D location and map animations",
  "Just Listed and Just Sold videos",
  "Personal-brand videos for agents",
  "Neighborhood guides",
  "Property ads",
  "Educational real estate content",
];

export const BUILD_EMPIRE_CARDS: readonly IconCardItem[] = [
  {
    icon: "phone",
    title: "Be the name in your industry.",
    body: "Turn your experience into content that builds trust before you ever say hello.",
    pill: "Personal-brand reels",
  },
  {
    icon: "layers",
    title: "Build an empire of pages.",
    body: "One page. Then another niche. Then another. Faceless brands, stories and education channels, all from one system and one afternoon a week.",
    pill: "One system · many pages",
  },
  {
    icon: "briefcase",
    title: "Make your business impossible to ignore.",
    body: "Demos, launches and ads that stop the scroll. No production department.",
    pill: "Demos · launches · ads",
  },
  {
    icon: "filmstrip",
    title: "Start your own creative agency.",
    body: "Businesses need content and most can’t make it. Offer video services and creative packages with full client kits.",
    pill: "Client kits unlocked",
  },
  {
    icon: "monitor",
    title: "Open doors you didn’t know existed.",
    body: "An audience attracts partnerships, collaborations and invitations you never had to chase.",
    pill: "Partnerships · collaborations · invitations",
  },
  {
    icon: "bolt",
    title: "Take your time back.",
    body: "Stop pushing clips around a timeline. Your evenings, your weekends and your creative energy are yours again.",
    pill: "No timeline",
  },
];

export const WHY_STACK_CARDS: readonly WhyStackCard[] = [
  {
    id: "m1",
    variant: "light",
    titlePrefix: "Stop paying for ",
    titleEm: "every edit.",
    body: "Freelance edits run up to $500 per video. This entire open-source Skill library is unlocked right here for $0.",
    skillNumber: "04",
  },
  {
    id: "m2",
    variant: "dark",
    titlePrefix: "Big-brand content. ",
    titleEm: "Without the big-brand budget.",
    body: "Brand launches, captions and motion graphics with a crisp studio look, customizable in plain TypeScript & Markdown.",
    skillNumber: "22",
  },
  {
    id: "m3",
    variant: "light",
    titlePrefix: "Spend less time editing. ",
    titleEm: "More time growing.",
    body: "A polished edit can take 10+ hours by hand. Yours starts with one copy-pasted prompt.",
    skillNumber: "02",
  },
  {
    id: "m4",
    variant: "dark",
    titlePrefix: "Real estate content. ",
    titleEm: "Without a videographer.",
    body: "Listing reels, property tours and animated map reveals — all 5 Real Estate Skills unlocked and ready to copy.",
    skillNumber: "RE1",
  },
];

export const MONEY_PILLS: readonly { readonly icon: IconName; readonly label: string }[] = [
  { icon: "dollar", label: "Sell video editing services" },
  { icon: "briefcase", label: "Launch an AI video agency" },
  { icon: "globe", label: "Work with international clients" },
  { icon: "storefront", label: "Create ads for online stores" },
  { icon: "chartArrow", label: "Grow your own pages" },
  { icon: "layers", label: "Build projects that are truly yours" },
];

export const SAVE_OLD_WAY_CARDS: readonly SaveOldWayCard[] = [
  {
    title: "Hiring professional editors",
    costCopy: "Billed per video, for every video.",
    theme: "talking-head",
  },
  {
    title: "Creative production agencies",
    costCopy: "Retainers, minimums, waiting lists.",
    theme: "ai-depth",
  },
  {
    title: "An internal production team",
    costCopy: "Salaries, every single month.",
    theme: "doc-noir",
  },
  {
    title: "Paywalled prompt packs",
    costCopy: "Blurred previews and gated docs.",
    theme: "saas-dark",
  },
  {
    title: "Several software subscriptions",
    costCopy: "A monthly bill for every tool.",
    theme: "ai-depth",
  },
  {
    title: "Outsourced ads and videos",
    costCopy: "Paid again for every new ad.",
    theme: "saas-dark",
  },
  {
    title: "Dozens of videos a month",
    costCopy: "The bill grows with every post.",
    theme: "talking-head",
  },
  {
    title: "Hundreds of hours learning",
    costCopy: "Time you never get back.",
    theme: "doc-noir",
  },
];

export const DOUBTS_CHECKS: readonly IconCardItem[] = [
  {
    icon: "dualPhone",
    title: "“Does Claude really copy a style?”",
    body: "Give it a reel you love and your own clip. Paste one line. Claude rebuilds that pacing, captions, and motion on your footage.",
    pill: "One line to paste",
  },
  {
    icon: "stopwatch",
    title: "“I don’t have time for a long setup.”",
    body: "Copy any Skill prompt or `SKILL.md` template straight from this page in seconds. Zero registration or account setup.",
    pill: "Instant copy-paste",
  },
  {
    icon: "cursor",
    title: "“I’m not technical.”",
    body: "If you can click Copy Prompt and paste into Claude, you can do this. Every data file in `src/data/` is clean and human-readable too.",
    pill: "Copy. Paste. Done.",
  },
  {
    icon: "lifebuoy",
    title: "“Can I customize the skills & code?”",
    body: "Yes — everything is open source under MIT. Edit `src/data/skills.ts` to tweak prompts, add new categories, or export JSON/Markdown.",
    pill: "100% open-source code",
  },
];

export const OPEN_SOURCE_WHY_CARDS: readonly {
  readonly num: string;
  readonly title: string;
  readonly body: string;
}[] = [
  {
    num: "01",
    title: "100% unlocked from line one.",
    body: "Every Skill prompt, `SKILL.md` template, Playbook chapter, and interactive tool on this page is open for direct viewing and copying — zero paywalls or login walls.",
  },
  {
    num: "02",
    title: "Runs on your own environment.",
    body: "There are no proprietary cloud servers or locked plugins. Take any prompt or template directly into Claude Code, Remotion, FFmpeg, or Blender on your machine.",
  },
  {
    num: "03",
    title: "Clean, modular codebase.",
    body: "Built cleanly with Next.js App Router, Tailwind CSS, Framer Motion, and editable TypeScript data files in `src/data/` with zero tracking pixels.",
  },
];

export const STACK_VALUE_ITEMS: readonly {
  readonly icon: IconName;
  readonly title: string;
  readonly subtitle: string;
  readonly refValue: string;
}[] = [
  {
    icon: "sparkles",
    title: "49 Core Claude Skills",
    subtitle: "Editable prompts + SKILL.md templates",
    refValue: "Unlocked",
  },
  {
    icon: "sparkles",
    title: "5 Real Estate Skills (RE1–RE5)",
    subtitle: "Depth reels, tours, maps & agency kits",
    refValue: "Unlocked",
  },
  {
    icon: "videoBox",
    title: "Complete Skills Playbook",
    subtitle: "All 4 index pages + 10-chapter structure",
    refValue: "Unlocked",
  },
  {
    icon: "waveform",
    title: "Exportable JSON & Markdown",
    subtitle: "One-click copy for every prompt & code block",
    refValue: "Unlocked",
  },
];

export const HARD_OBJECTIONS: readonly IconCardItem[] = [
  {
    icon: "book",
    title: "“Is this locked behind a course?”",
    body: "No. Every Skill, prompt template, and Playbook reference is unlocked right here on the page for immediate copy-paste.",
    pill: "Unlocked system",
  },
  {
    icon: "dollarCircle",
    title: "“Are there any hidden paywalls or trials?”",
    body: "Zero paywalls, zero FOMO popups, zero checkout redirects, and zero credit-card prompts anywhere in the codebase.",
    pill: "$0 · No paywalls",
  },
  {
    icon: "playCircle",
    title: "“Can I inspect the exact Skill code?”",
    body: "Yes. Every card lets you expand and copy both the short prompt and the full structured `SKILL.md` workflow specification.",
    pill: "54 Skills, full source",
  },
  {
    icon: "users",
    title: "“I’m a complete beginner. No coding needed?”",
    body: "You don't have to write code. Click Copy Prompt on any card, paste it into Claude, and customize anything later in `src/data/`.",
    pill: "Beginner-friendly",
  },
  {
    icon: "briefcase",
    title: "“Can I use this for clients and ads?”",
    body: "Yes. Use the prompts and generated code freely for personal brands, faceless pages, commercial ads, and client work.",
    pill: "MIT License",
  },
  {
    icon: "cpu",
    title: "“Does it include tracking or analytics scripts?”",
    body: "Zero. No `fbclid`, no Meta Pixel, no TikTok pixel, no Whop SDK, and no external analytics calls are included.",
    pill: "Zero tracking",
  },
  {
    icon: "dollarCircle",
    title: "“How easy is it to customize sections?”",
    body: "Every section is a standalone React component in `src/components/sections/` backed by typed arrays in `src/data/`.",
    pill: "Modular components",
  },
  {
    icon: "cpu",
    title: "“Can I export everything at once?”",
    body: "Yes — click Copy All Prompts (JSON) or open any Skill in the Playbook viewer to copy individual or full templates.",
    pill: "Instant export",
  },
];

export const FUTURE_COMPARISON = {
  v1: {
    label: "Version one",
    title: "Still invisible.",
    bullets: [
      "Still scrolling. Still watching others build.",
      "Still “about to” launch the page.",
      "Ideas still locked in your notes app.",
    ],
    closing: "Six more months of watching others do it.",
  },
  v2: {
    label: "Version two",
    title: "You started publishing.",
    bullets: [
      "You published every week. You learned what your audience loves.",
      "Your brand looks bigger, sharper, more alive online.",
      "Evenings back, ideas out, something that belongs to you taking shape.",
    ],
    closing: "The same six months. Something real, built, and it’s yours.",
  },
};

export const FAQS: readonly FaqItem[] = [
  {
    question: "Is everything really 100% unlocked with zero paywalls?",
    answer:
      "Yes. All 49 core Claude Skills, all 5 Real Estate Bonus Skills (RE1–RE5), the 5 interactive showcase tabs, the 7-preset Before & After wipe comparator, the Savings Calculator, and the Complete Skills Playbook viewer are 100% unlocked and directly accessible.",
  },
  {
    question: "Why is this open-source clone completely free?",
    answer:
      "This is a clean, open-source, paywall-free reconstruction built with Next.js, Tailwind CSS, and Framer Motion so you have full code ownership to study, customize, and copy-paste every component and Skill prompt.",
  },
  {
    question: "How do I copy and use a Skill prompt?",
    answer:
      "Scroll to the Skills Directory (#skills) or open the Playbook modal (#inside). Click 'Copy Prompt' for the ready-to-paste Claude command, or click 'Copy SKILL.md' to copy the complete Skill specification file.",
  },
  {
    question: "Where are all the prompts and categories stored in the code?",
    answer:
      "All 54 skills, categories, and prompt structures live in `src/data/skills.ts`. Showcase items live in `src/data/showcase.ts`, and page copy lives in `src/data/sections.ts`. You can add, edit, or reorder items in seconds.",
  },
  {
    question: "Are any tracking scripts, pixels, or checkout links included?",
    answer:
      "None at all. All `fbclid` handlers, Meta/TikTok tracking references, Whop checkout links, and enrollment countdown/scarcity popups have been completely removed.",
  },
  {
    question: "Can I build a personal brand with these Skills?",
    answer:
      "Yes. Talking-head workflows (Skills 01, 04, 08, 11), caption cloning (Skill 05), and personal-brand templates are ready to copy directly.",
  },
  {
    question: "Can I promote my business, SaaS, and products?",
    answer:
      "Yes. Chapter 5 (Skills 22–25) plus Bonus Skills 38, 41, and 42 cover brand commercials, code-driven SaaS demos, app promos, AI UGC, and static ad creatives.",
  },
  {
    question: "Can I make content without showing my face?",
    answer:
      "Yes. Chapter 4 (Skills 15–21) and Bonus Skills 40 & 44 cover AI-person depth edits, Netflix-style photo stories, Vox-style explainers, and 2D vector documentaries.",
  },
  {
    question: "Does it include the Real Estate Skills (RE1–RE5)?",
    answer:
      "Yes — all five Real Estate Skills (Listing Depth Reel, Villa & Ranch Tour, Listing Photos Reel, Map & Floor Plan Reels, and Agency Kit) are unlocked both in the Real Estate section and in the searchable directory.",
  },
  {
    question: "Can I use these templates for client work?",
    answer:
      "Yes. Skill 36 (Client Brand Kit) and all MIT-licensed components and prompt templates can be used freely for personal projects, commercial ads, or client delivery.",
  },
  {
    question: "What tools do I need on my machine to run prompts with Claude?",
    answer:
      "Just Claude (e.g. Claude Code / Claude Desktop) plus standard open-source media tools when rendering locally (such as FFmpeg, Remotion, or Blender for 3D scenes).",
  },
  {
    question: "Does the Before & After comparator work locally without external videos?",
    answer:
      "Yes! The interactive comparator uses a local HTML5 <canvas> dual-layer renderer with real-time pointer dragging and keyboard arrow support across all 7 presets.",
  },
  {
    question: "Can I search and filter all 54 Skills?",
    answer:
      "Yes. Use the live search bar and category filter pills inside the Skills Directory to filter by keyword, chapter, tag, or skill ID (`01`–`49`, `RE1`–`RE5`).",
  },
  {
    question: "How do I customize the colors, typography, or animations?",
    answer:
      "Global color tokens (`#F2F5FA`, `#E7ECF5`, `#0A1228`, `#0055FF`), fonts (`Inter`, `Instrument Serif`, `Anton`), and keyframe animations are defined cleanly in `src/app/globals.css` and `src/app/layout.tsx`.",
  },
  {
    question: "Can I export all 54 prompts at once?",
    answer:
      "Yes — the Unlocked Studio Stack section includes one-click buttons to copy the entire 54-skill catalog as structured JSON or Markdown.",
  },
  {
    question: "Is the layout responsive on mobile devices?",
    answer:
      "Yes. Every grid, marquee, tab rail, wipe slider, calculator, Playbook modal, and sticky mobile action bar adapts cleanly from 390px mobile screens up to wide desktops.",
  },
  {
    question: "How can I reuse individual sections in my own project?",
    answer:
      "Every section lives in its own modular file under `src/components/sections/` and only relies on standard Tailwind classes, Framer Motion, and `src/data/`.",
  },
];

export const DOCS_MODALS: readonly DocModalContent[] = [
  {
    id: "mit-license",
    label: "MIT License",
    title: "MIT Open-Source License",
    updated: "Open-Source Edition · 2026",
    sections: [
      {
        heading: "Permission Granted",
        paragraphs: [
          "Permission is hereby granted, free of charge, to any person obtaining a copy of this open-source project, components, and prompt templates, to deal in the software without restriction — including the rights to use, copy, modify, merge, publish, and distribute.",
        ],
      },
      {
        heading: "No Paywalls or Lock-In",
        paragraphs: [
          "Every component, animation, Playbook view, and prompt template in this repository is 100% unlocked for direct copying, pasting, and customization.",
        ],
      },
    ],
  },
  {
    id: "quickstart",
    label: "Quickstart Guide",
    title: "Quickstart & Claude Setup",
    updated: "Open-Source Edition · 2026",
    sections: [
      {
        heading: "1. Copy a Skill or Prompt",
        paragraphs: [
          "Browse all 54 Skills in the searchable directory above or inside the Playbook viewer. Click 'Copy Prompt' for an instant starting command, or click 'Copy SKILL.md' to grab the full Skill file.",
        ],
      },
      {
        heading: "2. Drop Into Your Claude Skills Folder",
        paragraphs: [
          "Save any copied SKILL.md inside `.agents/skills/<skill-slug>/SKILL.md` (or `~/.claude/skills/`) in your project workspace, then paste the starting prompt directly into Claude.",
        ],
      },
    ],
  },
  {
    id: "customization",
    label: "Customization Docs",
    title: "Customizing Data & Components",
    updated: "Open-Source Edition · 2026",
    sections: [
      {
        heading: "Editable Data Files",
        paragraphs: [
          "All 54 skills live in `src/data/skills.ts`, marquee/showcase cards live in `src/data/showcase.ts`, and copy blocks/FAQs live in `src/data/sections.ts`.",
        ],
      },
      {
        heading: "Modular Components",
        paragraphs: [
          "Copy any individual section component from `src/components/sections/` along with `src/components/ui/CopyButton.tsx` and `src/components/icons/Icons.tsx` into any Next.js or React project.",
        ],
      },
    ],
  },
  {
    id: "zero-tracking",
    label: "Privacy & Zero Tracking",
    title: "Zero Tracking & Clean Privacy",
    updated: "Open-Source Edition · 2026",
    sections: [
      {
        heading: "100% Local Execution",
        paragraphs: [
          "This open-source application contains zero analytics pixels, zero `fbclid` / UTM scripts, zero external payment SDKs, and zero telemetry beacons.",
        ],
      },
      {
        heading: "Clipboard & State",
        paragraphs: [
          "Clipboard copy actions, search filtering, range calculator math, and Before & After canvas rendering run entirely in your browser.",
        ],
      },
    ],
  },
];
