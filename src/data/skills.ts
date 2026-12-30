export interface VideoSkill {
  readonly id: string;
  readonly number: string;
  readonly slug: string;
  readonly title: string;
  readonly categoryId: SkillCategoryId;
  readonly categoryLabel: string;
  readonly lesson: string;
  readonly duration: string;
  readonly summary: string;
  readonly whatYouGiveClaude: string;
  readonly prompt: string;
  readonly skillMarkdown: string;
  readonly tags: readonly string[];
  readonly previewVariant:
    | "talking-head"
    | "style-copy"
    | "doc-vox"
    | "story-edit"
    | "ai-person"
    | "saas-ad"
    | "3d-motion"
    | "growth-carousel"
    | "client-kit"
    | "real-estate";
}

export type SkillCategoryId =
  | "essential-editing"
  | "talking-head-youtube"
  | "faceless-ai"
  | "ads-commercial"
  | "3d-motion"
  | "content-growth"
  | "freelancing-clients"
  | "bonus-advanced"
  | "bonus-real-estate";

export interface SkillCategory {
  readonly id: SkillCategoryId;
  readonly title: string;
  readonly shortLabel: string;
  readonly chapterTag: string;
  readonly lessonSummary: string;
  readonly note?: string;
}

export interface FeaturedExample {
  readonly id: "raw" | "copy" | "doc" | "story" | "ai";
  readonly tabLabel: string;
  readonly badge: string;
  readonly desktopHeading: string;
  readonly mobileHeading: string;
  readonly description: string;
  readonly prompt: string;
  readonly skillNumber: string;
  readonly previewTitle: string;
  readonly previewSubtitle: string;
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "essential-editing",
    title: "2. Essential Video Editing",
    shortLabel: "Essential Editing",
    chapterTag: "Chapter 2",
    lessonSummary: "7 lessons · 7 min",
  },
  {
    id: "talking-head-youtube",
    title: "3. Talking-Head & YouTube Editing",
    shortLabel: "Talking-Head & YT",
    chapterTag: "Chapter 3",
    lessonSummary: "7 lessons · 16 min",
  },
  {
    id: "faceless-ai",
    title: "4. Faceless & AI Video Creation",
    shortLabel: "Faceless & AI",
    chapterTag: "Chapter 4",
    lessonSummary: "13 lessons · 32 min",
    note: "Includes six AI-person reel styles (Skills 15–20) plus story edits.",
  },
  {
    id: "ads-commercial",
    title: "5. Video Ads & Commercial Editing",
    shortLabel: "Video Ads",
    chapterTag: "Chapter 5",
    lessonSummary: "4 lessons · 7 min",
  },
  {
    id: "3d-motion",
    title: "6. 3D & Motion Graphics",
    shortLabel: "3D & Motion",
    chapterTag: "Chapter 6",
    lessonSummary: "10 lessons · 14 min",
  },
  {
    id: "content-growth",
    title: "7. Content & Audience Growth",
    shortLabel: "Growth & Carousels",
    chapterTag: "Chapter 7",
    lessonSummary: "11 lessons · 13 min",
  },
  {
    id: "freelancing-clients",
    title: "8. Freelancing & Client Systems",
    shortLabel: "Client Systems",
    chapterTag: "Chapter 8",
    lessonSummary: "10 lessons · 12 min",
  },
  {
    id: "bonus-advanced",
    title: "BONUS — Advanced Claude Skills",
    shortLabel: "Bonus Advanced",
    chapterTag: "Bonus 1",
    lessonSummary: "13 lessons · 14 min",
  },
  {
    id: "bonus-real-estate",
    title: "BONUS 2 — Real Estate Skills",
    shortLabel: "Real Estate (RE1–RE5)",
    chapterTag: "Bonus 2",
    lessonSummary: "5 lessons · 6 min",
  },
];

export const FEATURED_EXAMPLES: readonly FeaturedExample[] = [
  {
    id: "raw",
    tabLabel: "Talking-head reel",
    badge: "Talking-head reel",
    desktopHeading: "Turn a raw clip into a reel worth posting.",
    mobileHeading: "A raw clip, ready to post.",
    description:
      "Claude cuts pauses and mistakes, adds word-by-word captions, smooth zooms and sound effects, and shows you the first 5 seconds first.",
    prompt: "Edit my clip into a finished short with captions and zooms.",
    skillNumber: "04",
    previewTitle: "You will never be",
    previewSubtitle: "Word-by-word caption + 1.08x push zoom",
  },
  {
    id: "copy",
    tabLabel: "Copy a reel I like",
    badge: "Reference → copy",
    desktopHeading: "Edit like your favorite creators.",
    mobileHeading: "Edit like your favorite creators.",
    description:
      "Give Claude a reference reel and your clip. It rebuilds the timing, cuts, text, zooms and sound on your footage.",
    prompt: "Copy this reference reel onto my clip.",
    skillNumber: "02",
    previewTitle: "REFERENCE SYNC",
    previewSubtitle: "Matched pacing, cuts, font & SFX timing",
  },
  {
    id: "doc",
    tabLabel: "Faceless documentary",
    badge: "Style reference",
    desktopHeading: "Tell a story without showing your face.",
    mobileHeading: "Tell a story, no camera.",
    description:
      "Narrated collage stories and animated documentaries. Give Claude the topic, or a reel like this one as a reference, and it builds the scenes.",
    prompt: "Make a 60-second Vox-style explainer about my topic.",
    skillNumber: "40",
    previewTitle: "and emotion began to flow",
    previewSubtitle: "Archival collage + kinetic paper highlight",
  },
  {
    id: "story",
    tabLabel: "Story edit",
    badge: "Story edit",
    desktopHeading: "Turn a voice-over and a few photos into a story.",
    mobileHeading: "Turn photos into a story.",
    description:
      "A 9:16 business story with no talking head: voice-over, moving photos and words that appear as they are said.",
    prompt: "Make a Netflix-style story edit from my voice-over and photos.",
    skillNumber: "21",
    previewTitle: "CHAPTER 01",
    previewSubtitle: "3D photo drift + synced voice-over captions",
  },
  {
    id: "ai",
    tabLabel: "AI-person reel",
    badge: "AI-person reel",
    desktopHeading: "Make an AI-person reel with big words behind them.",
    mobileHeading: "Big words behind your AI person.",
    description:
      "Claude cuts the person out of every frame, puts big animated words behind them, flies in photo cards and adds every sound. You give it one AI clip and your words.",
    prompt: "Make this reel with my AI person, my words and my brand.",
    skillNumber: "15",
    previewTitle: "YOU ARE CLIMBING",
    previewSubtitle: "Foreground subject mask + depth text layer",
  },
];

function buildSkillMarkdown(input: {
  slug: string;
  number: string;
  title: string;
  summary: string;
  whatYouGiveClaude: string;
  prompt: string;
  steps: readonly string[];
}): string {
  return `---
name: ${input.slug}
description: "${input.summary.replace(/"/g, '\\"')}"
skill_id: "${input.number}"
license: MIT
---

# ${input.number} — ${input.title}

## What it makes
${input.summary}

## What you give Claude
${input.whatYouGiveClaude}

## Starting prompt
\`\`\`text
${input.prompt}
\`\`\`

## Execution workflow
${input.steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}

## Output quality checklist
- Inspect the first 5 seconds preview frame-by-frame before rendering the full cut.
- Normalize speech loudness to -14 LUFS and balance SFX/risers cleanly below dialogue.
- Export 1080x1920 (9:16) or 1920x1080 (16:9) H.264 MP4 at 30/60fps with crisp subtitles.
`;
}

type RawSkillSeed = {
  number: string;
  slug: string;
  title: string;
  categoryId: SkillCategoryId;
  categoryLabel: string;
  lesson: string;
  duration: string;
  summary: string;
  whatYouGiveClaude: string;
  prompt: string;
  tags: readonly string[];
  previewVariant: VideoSkill["previewVariant"];
  steps: readonly string[];
};

const SKILL_SEEDS: readonly RawSkillSeed[] = [
  // Chapter 2 — Essential Video Editing (01-07)
  {
    number: "01",
    slug: "make-first-edit",
    title: "Make Your First Edit",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lessons 1.2 · 2.1",
    duration: "3:05",
    summary: "Timing, cuts, text, zooms and sound, rebuilt into your first complete vertical reel.",
    whatYouGiveClaude: "One raw talking clip (MP4/MOV) in your working folder.",
    prompt:
      "Use the make-first-edit Skill. Turn raw.mp4 into a 9:16 reel: trim dead air, add clean center captions, add subtle punch-in zooms on key phrases, and preview the first 5 seconds first.",
    tags: ["beginner", "captions", "zooms", "cuts"],
    previewVariant: "talking-head",
    steps: [
      "Probe video dimensions, frame rate, and speech transcript timestamps.",
      "Detect silences longer than 280ms and trim retakes cleanly with zero audio pops.",
      "Apply subtle 1.00 -> 1.09 ease-out punch zooms at phrase boundaries and render captions.",
    ],
  },
  {
    number: "02",
    slug: "copy-editing-style",
    title: "How to Copy Any Editing Style Onto New Footage With Claude",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lesson 2.2",
    duration: "1:15",
    summary: "Analyze a reference reel's cut cadence, typography, zoom curves, and SFX timing, then apply them to your clip.",
    whatYouGiveClaude: "A reference reel (`ref.mp4`) and your footage (`raw.mp4`).",
    prompt: "Use the copy-editing-style Skill. Copy this reference reel (ref.mp4) onto my clip (raw.mp4).",
    tags: ["reference", "style-copy", "pacing", "sfx"],
    previewVariant: "style-copy",
    steps: [
      "Extract shot boundaries, caption typography, color grade, and transition curves from ref.mp4.",
      "Map extracted timing intervals onto raw.mp4 transcript beats.",
      "Render a 5-second style-check preview before exporting the complete edit.",
    ],
  },
  {
    number: "03",
    slug: "reference-to-20-templates",
    title: "How to Turn One Reference Reel Into 20 Templates With Claude",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lesson 2.3",
    duration: "0:44",
    summary: "Extract reusable JSON layout, caption, color, and motion presets from one winning video.",
    whatYouGiveClaude: "One reference reel (`ref.mp4`) and your brand palette hex codes.",
    prompt:
      "Use the reference-to-20-templates Skill. Extract the structure of ref.mp4 and generate 20 reusable JSON edit templates with swappable hooks, fonts, and motion presets.",
    tags: ["templates", "automation", "reusable", "system"],
    previewVariant: "style-copy",
    steps: [
      "Deconstruct hook pacing, caption placement, zoom timings, and B-roll slots.",
      "Parameterize colors, font scales, and safe-zone margins into clean JSON presets.",
      "Export 20 ready-to-apply template variations sorted by hook style.",
    ],
  },
  {
    number: "04",
    slug: "raw-to-edit",
    title: "How to Turn Raw Footage Into a Finished Video With Claude",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lesson 2.4",
    duration: "0:45",
    summary: "Cut every pause and mistake, add word-by-word captions, smooth zooms, and subtle audio polish automatically.",
    whatYouGiveClaude: "Unedited talking-head footage (`raw.mp4`).",
    prompt:
      "Use the raw-to-edit Skill. Edit raw.mp4 into a finished short: cut every pause and mistake, word-by-word captions, smooth zooms. Show me the first 5 seconds first.",
    tags: ["raw-footage", "captions", "zooms", "audio"],
    previewVariant: "talking-head",
    steps: [
      "Transcribe audio with word-level timestamps and flag filler words or repeated takes.",
      "Build seamless J-cuts/L-cuts and smooth ease-in-out zooms on emphasized phrases.",
      "Sync word-by-word active-word highlight captions and render a 5-second preview.",
    ],
  },
  {
    number: "05",
    slug: "copy-caption-style",
    title: "How to Copy Any Caption Style With Claude",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lesson 2.5",
    duration: "0:35",
    summary: "Match exact font weight, tracking, stroke, drop-shadow, pop animation, and highlight color from any example.",
    whatYouGiveClaude: "A screenshot or clip of the target caption look plus your video.",
    prompt:
      "Use the copy-caption-style Skill. Match the exact caption typography, highlight animation, and safe-zone placement from ref-caption.png onto raw.mp4.",
    tags: ["captions", "typography", "karaoke", "styling"],
    previewVariant: "talking-head",
    steps: [
      "Measure font proportions, stroke thickness, shadow offset, and highlight color from reference.",
      "Generate word-timed ASS / Remotion caption layers matching the style rules.",
      "Preview 3 sample frames across light and dark scenes to verify readability.",
    ],
  },
  {
    number: "06",
    slug: "fix-bad-footage",
    title: "How to Fix Bad Footage With Claude",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lesson 2.6",
    duration: "0:33",
    summary: "Rescue noisy audio, flat exposure, shaky framing, and off-center crops in one non-destructive pass.",
    whatYouGiveClaude: "Low-light, noisy, or shaky raw video file.",
    prompt:
      "Use the fix-bad-footage Skill. Clean up raw.mp4: denoise speech, balance skin tones and contrast, stabilize handheld shake, and reframe cleanly to 9:16.",
    tags: ["cleanup", "denoise", "color-grade", "stabilize"],
    previewVariant: "talking-head",
    steps: [
      "Run spectral speech denoise, high-pass rumble cut, and -14 LUFS loudness normalization.",
      "Apply gentle S-curve contrast, white-balance correction, and micro-sharpening.",
      "Stabilize crop jitter while keeping subject centered in safe portrait bounds.",
    ],
  },
  {
    number: "07",
    slug: "podcast-to-10-shorts",
    title: "How to Turn One Podcast Into 10 Shorts With Claude",
    categoryId: "essential-editing",
    categoryLabel: "2. Essential Video Editing",
    lesson: "Lesson 2.7",
    duration: "0:41",
    summary: "Score a long recording for standalone hooks, clip the top 10 moments, reframe speakers, and caption every clip.",
    whatYouGiveClaude: "A full horizontal podcast or interview video file.",
    prompt:
      "Use the podcast-to-10-shorts Skill. Scan podcast.mp4 for the 10 strongest standalone 35–55s moments, crop cleanly to active speaker 9:16, add captions, and export all 10.",
    tags: ["podcast", "repurpose", "shorts", "batch"],
    previewVariant: "talking-head",
    steps: [
      "Transcribe full episode and rank 10 self-contained story/insight arcs with clean hooks.",
      "Track active speaker face coordinates for 9:16 reframing or split-screen reaction view.",
      "Batch-render 10 vertical clips with title cards, captions, and loudness leveling.",
    ],
  },

  // Chapter 3 — Talking-Head & YouTube Editing (08-14)
  {
    number: "08",
    slug: "warm-brown-talking-head",
    title: "How to Edit a Talking-Head Reel in the Warm Brown Style With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.1",
    duration: "2:13",
    summary: "Editorial warm-espresso grade, calm serif subtitles, minimal grain, and measured rhythm for founder reels.",
    whatYouGiveClaude: "A seated talking-head clip (`raw.mp4`).",
    prompt:
      "Use the warm-brown-talking-head Skill. Edit raw.mp4 in the warm espresso editorial look with crisp serif/sans mixed subtitles, gentle film grain, and smooth transitions.",
    tags: ["talking-head", "color-grade", "minimal", "editorial"],
    previewVariant: "talking-head",
    steps: [
      "Apply warm sepia-espresso LUT curve preserving natural skin highlights.",
      "Overlay compact lower-third editorial captions with subtle background scrim.",
      "Pace cuts with soft room-tone bridges and micro whoosh cues.",
    ],
  },
  {
    number: "09",
    slug: "youtube-editing-masterclass",
    title: "The Master Class of Professional YouTube Editing With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.2",
    duration: "2:23",
    summary: "Long-form 16:9 pacing: cold open hook, pattern interrupts every 12 seconds, chapters, B-roll, and sound design.",
    whatYouGiveClaude: "Your main A-roll YouTube video plus optional screen recordings or B-roll folder.",
    prompt:
      "Use the youtube-editing-masterclass Skill. Edit youtube-raw.mp4 into a retention-paced 16:9 YouTube video with a 20s cold open, B-roll inserts, chapter cards, and audio mixing.",
    tags: ["youtube", "16:9", "long-form", "retention"],
    previewVariant: "3d-motion",
    steps: [
      "Structure a sharp 15–25s cold open hook before the main intro.",
      "Insert pattern interrupts, callout cards, and zoomed screen highlights at topic shifts.",
      "Mix background bed at -26 LUFS under -14 LUFS voice with soft chapter transitions.",
    ],
  },
  {
    number: "10",
    slug: "youtube-motion-graphics",
    title: "How to Add Clean Motion Graphics to Any YouTube Video With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.3",
    duration: "2:15",
    summary: "Automated lower thirds, kinetic list cards, highlight callouts, and spring-eased UI overlays timed to your script.",
    whatYouGiveClaude: "A YouTube edit (`video.mp4`) and your brand accent hex color.",
    prompt:
      "Use the youtube-motion-graphics Skill. Add clean animated lower thirds, bullet callout cards, and screen-highlight boxes synced to speech timestamps in video.mp4.",
    tags: ["youtube", "motion-graphics", "callouts", "ui"],
    previewVariant: "3d-motion",
    steps: [
      "Detect key stats, lists, names, and frameworks from transcript timestamps.",
      "Render spring-eased vector motion graphic overlays with transparent alpha compositing.",
      "Composite overlays onto video.mp4 with subtle UI click SFX.",
    ],
  },
  {
    number: "11",
    slug: "horizontal-to-vertical",
    title: "How to Turn a Horizontal Talking Head Into a Vertical Reel With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.4",
    duration: "2:13",
    summary: "Smart face-tracking 16:9-to-9:16 reframe with punch-zoom variety so wide footage looks native on vertical feeds.",
    whatYouGiveClaude: "A 16:9 landscape talking-head clip.",
    prompt:
      "Use the horizontal-to-vertical Skill. Reframe landscape.mp4 into a dynamic 9:16 reel with face tracking, punch-in variety, and mobile-safe captions.",
    tags: ["reframe", "16:9-to-9:16", "face-track", "shorts"],
    previewVariant: "talking-head",
    steps: [
      "Track speaker face bounding box across frames to smooth pan-and-scan keyframes.",
      "Alternate medium and tight framing on sentence boundaries for visual momentum.",
      "Position captions strictly inside mobile safe-zones clear of platform UI.",
    ],
  },
  {
    number: "12",
    slug: "single-cam-podcast-dynamic",
    title: "How to Edit a Single-Camera Podcast Into a Dynamic Clip With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.5",
    duration: "2:14",
    summary: "Simulate a multi-cam setup from one static camera using smart crop angles, speaker splits, and kinetic subtitles.",
    whatYouGiveClaude: "A single-camera wide podcast shot (`podcast-wide.mp4`).",
    prompt:
      "Use the single-cam-podcast-dynamic Skill. Turn this static wide shot (podcast-wide.mp4) into a multi-angle vertical clip switching cleanly to whoever is speaking.",
    tags: ["podcast", "multi-cam", "crop", "speaker-diarization"],
    previewVariant: "talking-head",
    steps: [
      "Run audio diarization + facial mouth-activity detection to identify active speaker segments.",
      "Generate distinct tight crops for left speaker, right speaker, and stacked 2-up reaction shots.",
      "Add crisp speaker labels, animated captions, and punchy cut pacing.",
    ],
  },
  {
    number: "13",
    slug: "interview-editing-masterclass",
    title: "The Master Class of Interview Editing With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.6",
    duration: "2:33",
    summary: "Narrative arc assembly from raw Q&A footage: tighten answers, keep natural reactions, and add clean question titles.",
    whatYouGiveClaude: "Raw interview A-cam/B-cam files or single interview recording.",
    prompt:
      "Use the interview-editing-masterclass Skill. Cut interview.mp4 into a compelling story arc with clean question cards, reaction cutaways, and studio audio polish.",
    tags: ["interview", "storytelling", "q&a", "audio"],
    previewVariant: "talking-head",
    steps: [
      "Trim off-topic tangents while keeping authentic emotional beats and breath rhythm.",
      "Insert stylized question title overlays between thematic segments.",
      "Balance interviewer and guest mic channels cleanly.",
    ],
  },
  {
    number: "14",
    slug: "animated-maps-and-counters",
    title: "How to Add Animated Maps and Counters to Your Videos With Claude",
    categoryId: "talking-head-youtube",
    categoryLabel: "3. Talking-Head & YouTube Editing",
    lesson: "Lesson 3.7",
    duration: "2:18",
    summary: "Drop in smooth number count-ups, revenue/metric tickers, and animated map pins synced to narration.",
    whatYouGiveClaude: "Your video plus the numbers, milestones, or locations mentioned.",
    prompt:
      "Use the animated-maps-and-counters Skill. Detect every number and city in video.mp4 and generate animated count-up overlays and smooth map zoom graphics.",
    tags: ["maps", "counters", "data-viz", "motion-graphics"],
    previewVariant: "3d-motion",
    steps: [
      "Extract numeric metrics and place names with exact audio start/end timestamps.",
      "Render eased tabular-numeral counters and crisp vector/map camera glides.",
      "Composite overlays onto the main timeline with subtle ticker SFX.",
    ],
  },

  // Chapter 4 — Faceless & AI Video Creation (15-21)
  {
    number: "15",
    slug: "ai-person-you-are-climbing",
    title: "How to Make the “You Are Climbing” AI-Person Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.1",
    duration: "2:07",
    summary: "Cut out your AI spokesperson per frame, stack giant kinetic Anton words behind them, and fly in card overlays.",
    whatYouGiveClaude: "One AI-person clip (`ai-clip.mp4`), your script lines, and 3 brand photos.",
    prompt:
      "Use the ai-person-you-are-climbing Skill. Cut out my AI person, put giant kinetic words behind them, fly in photo cards, and add synced sound effects.",
    tags: ["ai-person", "depth-text", "matting", "viral-reel"],
    previewVariant: "ai-person",
    steps: [
      "Segment foreground person alpha matte across every frame cleanly.",
      "Place large layered display typography and radial spotlights behind the foreground cutout.",
      "Animate photo cards flying along curved Bezier arcs with whoosh and hit SFX.",
    ],
  },
  {
    number: "16",
    slug: "ai-person-new-brand-launched",
    title: "How to Make the “New Brand Launched” AI-Person Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.2",
    duration: "2:19",
    summary: "High-energy launch announcement reel with glass UI badges, notification popups, and spotlight lighting behind subject.",
    whatYouGiveClaude: "AI spokesperson clip plus brand name, launch date, and logo.",
    prompt:
      "Use the ai-person-new-brand-launched Skill. Build a brand-launch reel around ai-clip.mp4 with floating glass notification cards, bold behind-subject headers, and launch SFX.",
    tags: ["ai-person", "brand-launch", "glass-ui", "announcement"],
    previewVariant: "ai-person",
    steps: [
      "Composite dark cobalt spotlight gradient behind foreground subject.",
      "Generate frosted glass announcement cards popping in at key script reveals.",
      "Sync clean kinetic headlines and riser-to-impact audio cues.",
    ],
  },
  {
    number: "17",
    slug: "ai-person-let-claude-handle",
    title: "How to Make the “Let Claude Handle the Rest” AI-Person Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.3",
    duration: "2:06",
    summary: "Split foreground subject with floating workflow terminal/prompt cards, cursor animations, and rhythmic cuts.",
    whatYouGiveClaude: "AI clip plus 3 short workflow lines or prompt snippets.",
    prompt:
      "Use the ai-person-let-claude-handle Skill. Turn ai-clip.mp4 into a tech-workflow reel with floating terminal cards and animated cursor clicks behind the speaker.",
    tags: ["ai-person", "tech", "workflow", "cursor"],
    previewVariant: "ai-person",
    steps: [
      "Mask foreground speaker and anchor depth cards on left/right visual thirds.",
      "Animate fake prompt typing + cursor selection transitions synced to narration.",
      "Polish with crisp mechanical click and bass-drop audio layers.",
    ],
  },
  {
    number: "18",
    slug: "ai-person-make-better-content",
    title: "How to Make the “Make Better Content” AI-Person Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.4",
    duration: "2:03",
    summary: "Comparison-driven creator hook reel pairing before/after mini cards with bold dual-font kinetic typography.",
    whatYouGiveClaude: "AI-person video and 2 before/after comparison stills or metrics.",
    prompt:
      "Use the ai-person-make-better-content Skill. Create a creator-growth reel from ai-clip.mp4 featuring dual-font headlines and animated comparison mini-cards.",
    tags: ["ai-person", "comparison", "creator", "typography"],
    previewVariant: "ai-person",
    steps: [
      "Render oversized stacked background typography alternating bold sans and italic serif.",
      "Slide in before/after comparison mini-frames beside the foreground silhouette.",
      "Add tight beat-matched cuts and crisp caption transitions.",
    ],
  },
  {
    number: "19",
    slug: "ai-person-value-not-cost",
    title: "How to Make the “Value, Not Cost” AI-Person Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.5",
    duration: "2:08",
    summary: "High-contrast persuasive reel with animated strikethrough numbers, receipt-style cards, and bold statement reveals.",
    whatYouGiveClaude: "AI clip plus the key numbers/comparisons in your message.",
    prompt:
      "Use the ai-person-value-not-cost Skill. Edit ai-clip.mp4 with bold animated number cards, strikethrough cost comparisons, and punchy background typography.",
    tags: ["ai-person", "persuasion", "numbers", "motion"],
    previewVariant: "ai-person",
    steps: [
      "Extract comparison figures and format display-numeral counter animations.",
      "Trigger animated diagonal slash/strikethrough cues timed to vocal emphasis.",
      "Layer clean low-end impact SFX underneath high-contrast captions.",
    ],
  },
  {
    number: "20",
    slug: "ai-person-dont-expect-growth",
    title: "How to Make the “Don't Expect the Growth” AI-Person Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.6",
    duration: "2:00",
    summary: "Moody motivational reel with rising chart curves behind the speaker, spotlight vignette, and clean pacing.",
    whatYouGiveClaude: "AI clip (`ai-clip.mp4`) and your growth statement copy.",
    prompt:
      "Use the ai-person-dont-expect-growth Skill. Turn ai-clip.mp4 into a dramatic growth reel with an animated upward curve and bold typography behind the subject.",
    tags: ["ai-person", "chart", "motivational", "faceless"],
    previewVariant: "ai-person",
    steps: [
      "Build dark studio depth vignette and composite clean foreground person cutout.",
      "Animate glowing SVG growth curve drawing behind the speaker shoulder line.",
      "Sync crisp 2-line captions with ambient sub-pulse and transition risers.",
    ],
  },
  {
    number: "21",
    slug: "netflix-story-reel",
    title: "How to Edit a Netflix-Style Story Reel With Claude",
    categoryId: "faceless-ai",
    categoryLabel: "4. Faceless & AI Video Creation",
    lesson: "Lesson 4.7",
    duration: "2:43",
    summary: "9:16 documentary story edit with no talking head: voice-over, drifting 3D photos, film grain, and timed narrative words.",
    whatYouGiveClaude: "A voice-over audio file (`vo.mp3`) and 6–12 photos or clips.",
    prompt:
      "Use the netflix-story-reel Skill. Make a Netflix-style story edit from my voice-over (vo.mp3) and photos with 3D Ken Burns motion and timed captions.",
    tags: ["story-edit", "faceless", "voiceover", "photos"],
    previewVariant: "story-edit",
    steps: [
      "Transcribe vo.mp3 and divide narrative into 2–3 second visual beats.",
      "Assign slow 3D parallax drift, light leaks, and subtle 35mm grain to each photo.",
      "Overlay center-aligned cinematic words appearing dynamically as spoken.",
    ],
  },

  // Chapter 5 — Video Ads & Commercial Editing (22-25)
  {
    number: "22",
    slug: "brand-ads-from-website",
    title: "The Master Class of Brand Ads Built From Any Website With Claude",
    categoryId: "ads-commercial",
    categoryLabel: "5. Video Ads & Commercial Editing",
    lesson: "Lesson 5.1",
    duration: "1:08",
    summary: "Inspect a brand's live visual identity, extract colors/fonts/copy, and assemble a commercial spot automatically.",
    whatYouGiveClaude: "A brand URL or brand screenshots + core value proposition.",
    prompt:
      "Use the brand-ads-from-website Skill. Inspect our brand tokens and build a 20-second vertical commercial showcasing our hero headline, product UI, and call-to-action.",
    tags: ["ads", "brand", "commercial", "website"],
    previewVariant: "saas-ad",
    steps: [
      "Capture brand colors, typography hierarchy, and product UI screenshots.",
      "Choreograph a 4-beat ad structure: Hook -> Problem -> Product Reveal -> CTA.",
      "Render smooth 3D camera pans across UI frames with upbeat percussive SFX.",
    ],
  },
  {
    number: "23",
    slug: "saas-ad-in-code",
    title: "How to Create a SaaS Ad Entirely in Code With Claude",
    categoryId: "ads-commercial",
    categoryLabel: "5. Video Ads & Commercial Editing",
    lesson: "Lesson 5.2",
    duration: "2:06",
    summary: "Zero screen-recording needed: programmatically render crisp vector UI scenes, cursor clicks, and feature highlights in code.",
    whatYouGiveClaude: "Your SaaS product name, 3 key features, and brand colors.",
    prompt:
      "Use the saas-ad-in-code Skill. Build a 30-second Remotion/code-driven SaaS launch ad showing interactive dashboard cards, cursor clicks, and kinetic headlines.",
    tags: ["saas", "remotion", "code-video", "product-ad"],
    previewVariant: "saas-ad",
    steps: [
      "Generate crisp vector UI cards in code so text and borders stay razor-sharp at 4K.",
      "Script spring-physics transitions, typing animations, and cursor interactions.",
      "Export cleanly in both 9:16 social and 16:9 Product Hunt aspect ratios.",
    ],
  },
  {
    number: "24",
    slug: "saas-launch-promo",
    title: "How to Create a SaaS Launch Promo With Claude",
    categoryId: "ads-commercial",
    categoryLabel: "5. Video Ads & Commercial Editing",
    lesson: "Lesson 5.3",
    duration: "2:14",
    summary: "Fast-paced feature sizzle reel pairing real product clips with punchy typography slams and sound risers.",
    whatYouGiveClaude: "2–4 short screen recordings and 4 feature taglines.",
    prompt:
      "Use the saas-launch-promo Skill. Turn these screen clips into a 25-second launch promo with 3D perspective zooms, bold tagline cards, and crisp SFX hits.",
    tags: ["saas", "launch", "promo", "screen-recording"],
    previewVariant: "saas-ad",
    steps: [
      "Trim screen recordings to fastest action moments at 1.25x–1.5x speed.",
      "Tilt frames inside subtle glass device bezels with spotlight reflections.",
      "Intercut 0.8s kinetic headline cards synced to percussive audio hits.",
    ],
  },
  {
    number: "25",
    slug: "premium-app-promo",
    title: "How to Create a Premium App Promo With Claude",
    categoryId: "ads-commercial",
    categoryLabel: "5. Video Ads & Commercial Editing",
    lesson: "Lesson 5.4",
    duration: "1:56",
    summary: "Apple-keynote-inspired mobile app promo with floating phone frames, smooth gestures, and clean feature captions.",
    whatYouGiveClaude: "3 mobile app screen captures or UI mockups and app name.",
    prompt:
      "Use the premium-app-promo Skill. Build a sleek mobile app promo featuring 3D floating iPhone mockups, gesture rings, and minimalist kinetic copy.",
    tags: ["app-promo", "mobile", "3d-phone", "commercial"],
    previewVariant: "saas-ad",
    steps: [
      "Place screen captures inside angled dark metallic phone bezels with soft shadows.",
      "Animate tap ripple indicators and smooth spring transitions between app screens.",
      "Finish with clean App Store/launch lockup card.",
    ],
  },

  // Chapter 6 — 3D & Motion Graphics (26-30)
  {
    number: "26",
    slug: "control-blender-with-claude",
    title: "How to Control Blender With Claude",
    categoryId: "3d-motion",
    categoryLabel: "6. 3D & Motion Graphics",
    lesson: "Lesson 6.1",
    duration: "1:56",
    summary: "Drive Blender headlessly via Python scripts written by Claude to stage lighting, cameras, materials, and renders.",
    whatYouGiveClaude: "A scene description or 3D asset (`.glb`/`.obj`) and target aspect ratio.",
    prompt:
      "Use the control-blender-with-claude Skill. Write and run a headless Blender Python script that sets up a 3-point studio rim light, camera orbit animation, and renders a 6-second clip.",
    tags: ["blender", "3d", "python", "rendering"],
    previewVariant: "3d-motion",
    steps: [
      "Generate clean Blender `bpy` Python scene setup with studio area lights and Cyclorama backdrop.",
      "Keyframe Bezier camera dolly/orbit motion and realistic metallic/glass shaders.",
      "Render PNG sequence or MP4 frames cleanly with progress logging.",
    ],
  },
  {
    number: "27",
    slug: "3d-laptop-scene",
    title: "How to Create a 3D Laptop Scene With Claude",
    categoryId: "3d-motion",
    categoryLabel: "6. 3D & Motion Graphics",
    lesson: "Lesson 6.2",
    duration: "2:04",
    summary: "Animated 3D laptop opening, screen reveal, and angled camera flyover displaying your website or video.",
    whatYouGiveClaude: "A screenshot or video of your app/website to display on the laptop screen.",
    prompt:
      "Use the 3d-laptop-scene Skill. Place screen.png onto an angled 3D dark aluminum laptop scene with dramatic blue rim lighting and a smooth camera push-in.",
    tags: ["3d-laptop", "mockup", "product-reveal", "motion"],
    previewVariant: "3d-motion",
    steps: [
      "Map target screen texture with crisp screen glow and anti-aliased bevel highlights.",
      "Animate lid open + low-angle camera sweep across keyboard and display.",
      "Composite over midnight-blue gradient studio backdrop.",
    ],
  },
  {
    number: "28",
    slug: "laptop-motion-reels",
    title: "How Laptop Motion Reels Work (and How to Make Them With Claude)",
    categoryId: "3d-motion",
    categoryLabel: "6. 3D & Motion Graphics",
    lesson: "Lessons 6.3–5",
    duration: "3:24",
    summary: "Full multi-shot laptop motion reel combining macro screen pans, floating feature cards, and rhythmic match-cuts.",
    whatYouGiveClaude: "3–5 UI screenshots or web sections plus reel script.",
    prompt:
      "Use the laptop-motion-reels Skill. Build a 20-second 9:16 laptop motion reel rotating cleanly across these 4 screens with depth-of-field blur and kinetic captions.",
    tags: ["3d-laptop", "reel", "ui-showcase", "camera-motion"],
    previewVariant: "3d-motion",
    steps: [
      "Sequence 4 matched 3D perspective camera angles synchronized on beat markers.",
      "Apply subtle depth-of-field blur to peripheral UI while keeping headline crisp.",
      "Export vertical 9:16 MP4 with mechanical click and swoosh SFX.",
    ],
  },
  {
    number: "29",
    slug: "animated-map-reels",
    title: "How Animated Map Reels Work (and How to Make Them With Claude)",
    categoryId: "3d-motion",
    categoryLabel: "6. 3D & Motion Graphics",
    lesson: "Lessons 6.6–9",
    duration: "4:22",
    summary: "Smooth 3D map zoom-ins, glowing route lines, custom location pins, and distance/travel callout badges.",
    whatYouGiveClaude: "2+ city/neighborhood coordinates or names and your narration.",
    prompt:
      "Use the animated-map-reels Skill. Create an animated map reel flying from New York to Austin with a glowing cobalt route path, pin drops, and milestone counters.",
    tags: ["map-animation", "travel", "geolocations", "3d"],
    previewVariant: "3d-motion",
    steps: [
      "Build vector/tile map canvas with custom dark or editorial light styling.",
      "Interpolate parabolic zoom-out -> flight arc -> zoom-in camera path.",
      "Render glowing route stroke animation, pulsing location pins, and label badges.",
    ],
  },
  {
    number: "30",
    slug: "monitor-motion-graphics",
    title: "How to Create Monitor Motion Graphics With Claude",
    categoryId: "3d-motion",
    categoryLabel: "6. 3D & Motion Graphics",
    lesson: "Lesson 6.10",
    duration: "1:59",
    summary: "Ultrawide studio monitor setup displaying multiple live floating windows, waveforms, and code/video panels.",
    whatYouGiveClaude: "1–3 screen visuals or workflow clips.",
    prompt:
      "Use the monitor-motion-graphics Skill. Composite these clips inside a floating studio monitor frame with parallax background cards and subtle ambient glow.",
    tags: ["monitor", "motion-graphics", "workspace", "3d"],
    previewVariant: "3d-motion",
    steps: [
      "Build multi-layer parallax monitor scene with glass reflection pass.",
      "Animate side-panel metrics and audio waveform bars alongside main viewport.",
      "Render smooth camera drift with studio lighting flare.",
    ],
  },

  // Chapter 7 — Content & Audience Growth (31-35)
  {
    number: "31",
    slug: "before-after-posts",
    title: "How to Create Before/After Posts With Claude",
    categoryId: "content-growth",
    categoryLabel: "7. Content & Audience Growth",
    lesson: "Lesson 7.7",
    duration: "1:05",
    summary: "Wipe-reveal, split-screen, or morph before/after reels and carousels that prove transformation in 3 seconds.",
    whatYouGiveClaude: "A `before` clip/photo and an `after` clip/photo.",
    prompt:
      "Use the before-after-posts Skill. Create a 9:16 wipe-slider reel comparing before.mp4 and after.mp4 with crisp BEFORE/AFTER pills and a mid-clip reveal swipe.",
    tags: ["before-after", "comparison", "growth", "wipe"],
    previewVariant: "style-copy",
    steps: [
      "Align aspect ratios, brightness, and frame timestamps across before and after sources.",
      "Animate a glowing vertical divider line sweeping back and forth with sound cue.",
      "Add minimal context headline at top safe-zone.",
    ],
  },
  {
    number: "32",
    slug: "plush-mascot-reels",
    title: "How to Create Plush Mascot Reels With Claude",
    categoryId: "content-growth",
    categoryLabel: "7. Content & Audience Growth",
    lesson: "Lesson 7.8",
    duration: "1:24",
    summary: "Charming character-led storytelling reels pairing custom mascot visuals with warm bounce physics and story captions.",
    whatYouGiveClaude: "Mascot character images and a 30-second script.",
    prompt:
      "Use the plush-mascot-reels Skill. Animate these 4 mascot frames with playful spring bounce, speech bubble popups, and warm cozy SFX into a 9:16 story reel.",
    tags: ["mascot", "character", "story", "viral"],
    previewVariant: "growth-carousel",
    steps: [
      "Cut character layers cleanly and apply playful spring squash-and-stretch entrance.",
      "Sync expressive speech bubbles and clean rounded subtitles to voiceover.",
      "Blend cozy lo-fi bed with subtle pop and sparkle SFX.",
    ],
  },
  {
    number: "33",
    slug: "three-panel-reels",
    title: "How to Create Three-Panel Reels With Claude",
    categoryId: "content-growth",
    categoryLabel: "7. Content & Audience Growth",
    lesson: "Lesson 7.9",
    duration: "1:22",
    summary: "Triptych 3-row stacked vertical layout showing multiple angles, steps, or reactions simultaneously.",
    whatYouGiveClaude: "3 video clips (`top.mp4`, `mid.mp4`, `bot.mp4`) and a header hook.",
    prompt:
      "Use the three-panel-reels Skill. Stack top.mp4, mid.mp4, and bot.mp4 into a sleek rounded 3-panel vertical triptych with sequential highlight focus.",
    tags: ["three-panel", "split-screen", "montage", "reels"],
    previewVariant: "growth-carousel",
    steps: [
      "Crop and align 3 rounded 16:9 panels evenly inside a 1080x1920 grid with thin borders.",
      "Dim inactive panels slightly while spotlighting the currently active panel.",
      "Overlay bold top hook header and clean unified captions.",
    ],
  },
  {
    number: "34",
    slug: "monitor-room-reels",
    title: "How to Create Monitor Room Reels With Claude",
    categoryId: "content-growth",
    categoryLabel: "7. Content & Audience Growth",
    lesson: "Lesson 7.10",
    duration: "1:27",
    summary: "Aesthetic multi-screen command-room composite playing synchronized clips across curved or stacked studio displays.",
    whatYouGiveClaude: "2–4 clips to play inside the studio screens plus narration.",
    prompt:
      "Use the monitor-room-reels Skill. Build a moody dark command-room reel playing my 3 clips across curved studio monitors with subtle ambient screen glow.",
    tags: ["monitor-room", "aesthetic", "faceless", "atmosphere"],
    previewVariant: "3d-motion",
    steps: [
      "Perspective-warp each input clip onto dark studio display planes cleanly.",
      "Add realistic screen light spill, micro scanlines, and slow dolly camera drift.",
      "Layer crisp centered white captions in the lower third.",
    ],
  },
  {
    number: "35",
    slug: "generate-visual-scene-ideas",
    title: "How to Generate Fresh Visual Scene Ideas With Claude",
    categoryId: "content-growth",
    categoryLabel: "7. Content & Audience Growth",
    lesson: "Lesson 7.11",
    duration: "2:07",
    summary: "Turn any plain script or blog post into a beat-by-beat visual storyboard with exact motion, prop, and SFX cues.",
    whatYouGiveClaude: "A draft script, tweet thread, or topic bullet list.",
    prompt:
      "Use the generate-visual-scene-ideas Skill. Break this 45-second script into 12 visual beats with specific camera angles, motion-graphic cues, and which REA/Claude Skill fits each scene.",
    tags: ["ideation", "storyboard", "scripting", "hooks"],
    previewVariant: "growth-carousel",
    steps: [
      "Split script into 2–4 second attention beats highlighting hook, tension, and payoff.",
      "Propose concrete visual metaphors (diagrams, UI mockups, props, cutouts) per beat.",
      "Output a production-ready JSON + Markdown shot list.",
    ],
  },

  // Chapter 8 — Freelancing & Client Systems (36)
  {
    number: "36",
    slug: "client-brand-kit",
    title: "How to Build a Client Brand Kit With Claude",
    categoryId: "freelancing-clients",
    categoryLabel: "8. Freelancing & Client Systems",
    lesson: "Lesson 8.9",
    duration: "1:26",
    summary: "Package a client's fonts, hex colors, logo watermarks, caption rules, and intro stings into one reusable Skill config.",
    whatYouGiveClaude: "Client name, website/logo, colors, and sample preference notes.",
    prompt:
      "Use the client-brand-kit Skill. Generate a reusable brand-kit.json and customized caption/lower-third preset for Acme Co using #0055FF, Inter, and their logo.",
    tags: ["clients", "brand-kit", "agency", "presets"],
    previewVariant: "client-kit",
    steps: [
      "Store client typography, primary/accent hex palette, safe-zone margins, and audio levels.",
      "Generate ready-to-paste client wrapper prompt so every future edit stays 100% on-brand.",
      "Verify contrast ratio of captions and overlays against client backgrounds.",
    ],
  },

  // BONUS — Advanced Claude Skills (37-49)
  {
    number: "37",
    slug: "premium-motion-graphics-masterclass",
    title: "The Master Class of Premium Motion Graphics With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.1",
    duration: "0:50",
    summary: "Bespoke agency-level editorial motion graphics: custom Bezier physics, glass refraction cards, and kinetic grids.",
    whatYouGiveClaude: "Topic copy or pitch deck slides and brand color tokens.",
    prompt:
      "Use the premium-motion-graphics Skill. Turn these 5 bullet points into a dark-and-cobalt editorial motion-graphics reel with custom Bezier easing and glass cards.",
    tags: ["advanced", "motion-graphics", "editorial", "bezier"],
    previewVariant: "3d-motion",
    steps: [
      "Design cohesive multi-scene storyboard with matching typographic hierarchy.",
      "Apply custom cubic-bezier(0.2, 0.8, 0.2, 1) transitions and depth blur.",
      "Layer crisp high-frequency UI clicks and low-end sub transitions.",
    ],
  },
  {
    number: "38",
    slug: "cinematic-ai-commercials",
    title: "The Master Class of Cinematic AI Commercials With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.2",
    duration: "1:01",
    summary: "Assemble AI-generated video shots into a cohesive 30-second commercial with sound design, color matching, and packshot.",
    whatYouGiveClaude: "4–8 AI-generated video clips, voice-over, and brand product shot.",
    prompt:
      "Use the cinematic-ai-commercials Skill. Assemble these AI video clips into a 30s commercial with matched film grade, dramatic sound riser, and final brand end-card.",
    tags: ["commercial", "ai-video", "cinematic", "sound-design"],
    previewVariant: "saas-ad",
    steps: [
      "Color-match luminance and contrast across disparate AI-generated clips.",
      "Cut strictly on action and rhythmic sound hits, finishing on crisp packshot lockup.",
      "Mix cinematic risers, foley atmosphere, and clean voice-over.",
    ],
  },
  {
    number: "39",
    slug: "social-media-growth-engine",
    title: "How to Build a Social Media Growth Engine With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.3",
    duration: "1:02",
    summary: "Plan a weekly 7-slot multi-format content pipeline pairing talking-head, carousels, and faceless reels.",
    whatYouGiveClaude: "Your niche, target audience, and 3 weekly raw recordings or notes.",
    prompt:
      "Use the social-media-growth-engine Skill. Build a 7-day publishing plan from my 3 topics, mapping each day to an exact Skill, hook angle, and caption template.",
    tags: ["growth", "workflow", "calendar", "strategy"],
    previewVariant: "growth-carousel",
    steps: [
      "Balance top-of-funnel hooks, mid-funnel tutorials, and trust-building case studies.",
      "Assign specific Skill workflows so production fits inside one focused session.",
      "Export copy-paste prompts for every slot in the weekly batch.",
    ],
  },
  {
    number: "40",
    slug: "vox-style-animated-explainers",
    title: "How to Create Vox-Style Animated Explainers With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.4",
    duration: "1:04",
    summary: "Paper-cut archival collages, yellow/blue highlighter underlines, animated data charts, and crisp narration pacing.",
    whatYouGiveClaude: "An explainer topic or voice-over plus archival/stock images.",
    prompt:
      "Use the vox-style-animated-explainers Skill. Make a 60-second Vox-style explainer about my topic with textured paper backgrounds, highlighter sweeps, and animated diagrams.",
    tags: ["vox", "documentary", "explainer", "collage"],
    previewVariant: "doc-vox",
    steps: [
      "Layer subtle halftone/paper texture backdrop with cutout archival cutouts.",
      "Animate marker highlighter reveals on headline quotes and inline data charts.",
      "Sync typewriter ticks, paper rustle, and subtle tonal bed under narration.",
    ],
  },
  {
    number: "41",
    slug: "ai-ugc-ads",
    title: "How to Create AI UGC Ads With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.5",
    duration: "1:08",
    summary: "Authentic handheld-feel UGC direct-response ads combining hook variations, native captions, and product demo cutaways.",
    whatYouGiveClaude: "An AI spokesperson clip, product B-roll, and 3 hook lines.",
    prompt:
      "Use the ai-ugc-ads Skill. Generate 3 hook variations of a direct-response UGC ad combining creator.mp4 with product-demo.mp4 and native social captions.",
    tags: ["ugc", "ads", "hooks", "ecommerce"],
    previewVariant: "saas-ad",
    steps: [
      "Open with 3 distinct scroll-stopping 2-second visual + vocal hook variants.",
      "Intercut authentic product-in-hand demo clips at 4s and 11s.",
      "Style captions like native platform text overlays for authentic organic feel.",
    ],
  },
  {
    number: "42",
    slug: "on-brand-static-ads",
    title: "How to Create On-Brand Static Ads With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.6",
    duration: "0:58",
    summary: "Design crisp high-converting 1:1 and 4:5 static ad creatives in HTML/SVG/Canvas exported cleanly to PNG.",
    whatYouGiveClaude: "Product cutout photo, headline, 3 proof bullets, and brand colors.",
    prompt:
      "Use the on-brand-static-ads Skill. Generate 4 high-converting 4:5 static ad layouts (Comparison, Bento, Checklist, Big Stat) using our brand colors and export crisp PNGs.",
    tags: ["static-ads", "design", "ecommerce", "conversion"],
    previewVariant: "growth-carousel",
    steps: [
      "Render crisp typography and clean badge hierarchy in headless Chromium / SVG.",
      "Generate 4 proven ad archetypes (Vs Comparison, Proof Callout, Feature Grid, Stat).",
      "Export 1080x1350 and 1080x1080 ad-ready images.",
    ],
  },
  {
    number: "43",
    slug: "complete-carousels",
    title: "How to Create Complete Carousels With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.7",
    duration: "1:04",
    summary: "Turn any idea or video transcript into a swipe-worthy 6–10 slide Instagram/LinkedIn carousel with continuous visual flow.",
    whatYouGiveClaude: "Topic notes or a video transcript plus brand accent color.",
    prompt:
      "Use the complete-carousels Skill. Turn this breakdown into an 8-slide 1080x1350 carousel with a bold editorial cover slide, numbered cards, and continuous cross-slide motif.",
    tags: ["carousel", "instagram", "linkedin", "design"],
    previewVariant: "growth-carousel",
    steps: [
      "Distill core hook into Slide 1 and structure Slides 2–7 as scannable visual takeaways.",
      "Maintain consistent margins, pagination pill, and brand typography across slides.",
      "Export ready-to-upload sequential PNG slides.",
    ],
  },
  {
    number: "44",
    slug: "animated-2d-documentaries",
    title: "How to Create Animated 2D Documentaries With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.8",
    duration: "1:07",
    summary: "Minimalist vector character & silhouette storytelling in monochrome/accent palettes with smooth 2D scene transitions.",
    whatYouGiveClaude: "A narrative script or voice-over (`narration.mp3`).",
    prompt:
      "Use the animated-2d-documentaries Skill. Turn narration.mp3 into a sleek monochrome-and-blue 2D vector documentary with expressive geometric scenes and crisp subtitles.",
    tags: ["2d-animation", "documentary", "faceless", "svg"],
    previewVariant: "doc-vox",
    steps: [
      "Map narrative beats to clean minimalist SVG geometric scenes and camera zooms.",
      "Animate parallax foreground/background layers at smooth 30fps.",
      "Add archival soundscape texture and lower-third narrative captions.",
    ],
  },
  {
    number: "45",
    slug: "viral-instagram-reels",
    title: "How to Edit Viral Instagram Reels With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.9",
    duration: "0:59",
    summary: "Retention-engineered Instagram Reels pacing: visual reset every 1.8s, loopable ending, and share-worthy visual hook.",
    whatYouGiveClaude: "Your raw clip and target topic.",
    prompt:
      "Use the viral-instagram-reels Skill. Edit raw.mp4 for maximum Instagram Reels retention with a 1.5s visual hook, tight pacing, and a seamless loop back to frame 1.",
    tags: ["instagram", "reels", "retention", "loop"],
    previewVariant: "talking-head",
    steps: [
      "Lead with strongest visual contrast and bold on-screen hook within 0.4 seconds.",
      "Alternate crop scale, graphics, and B-roll every 1.8–2.5 seconds.",
      "Cut final sentence seamlessly into opening beat for clean loop playback.",
    ],
  },
  {
    number: "46",
    slug: "research-viral-content",
    title: "How to Research Viral Content in Your Niche With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.10",
    duration: "0:59",
    summary: "Break down outlier hooks, pacing patterns, and format structures across top-performing niche videos.",
    whatYouGiveClaude: "Your niche, 3–5 reference transcripts/notes, or competitor hook examples.",
    prompt:
      "Use the research-viral-content Skill. Analyze these 5 top-performing niche scripts, extract the winning hook formulas and pacing patterns, and draft 10 fresh video outlines.",
    tags: ["research", "hooks", "niche", "strategy"],
    previewVariant: "growth-carousel",
    steps: [
      "Catalog hook opening patterns (curiosity gap, contrarian, proof-first, visual shock).",
      "Measure word density per 5-second block and payoff timing.",
      "Generate 10 tailored scripts mapped directly to your executable Skills.",
    ],
  },
  {
    number: "47",
    slug: "one-video-to-multi-format",
    title: "How to Turn One Video Into Clips, Posts and Carousels With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.11",
    duration: "0:58",
    summary: "Multi-format repurposing pipeline extracting vertical shorts, carousel slides, and crisp quote posts from one master recording.",
    whatYouGiveClaude: "One master video file (`master.mp4`).",
    prompt:
      "Use the one-video-to-multi-format Skill. Repurpose master.mp4 into 3 vertical reels, 1 eight-slide carousel, and 3 short written posts ready to schedule.",
    tags: ["repurpose", "omnibus", "clips", "carousels"],
    previewVariant: "growth-carousel",
    steps: [
      "Extract 3 high-signal vertical clip segments and render with captions.",
      "Summarize main framework into an 8-slide carousel deck.",
      "Write concise LinkedIn/X companion posts aligned with the clips.",
    ],
  },
  {
    number: "48",
    slug: "build-youtube-channel",
    title: "The Master Class of Building a YouTube Channel With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.12",
    duration: "1:33",
    summary: "End-to-end packaging system: clickable title + thumbnail concept pairs, opening 30-second retention edit, and outro CTA.",
    whatYouGiveClaude: "Channel niche, episode topic, and rough talking points.",
    prompt:
      "Use the build-youtube-channel Skill. Package this episode idea with 5 title/thumbnail concepts, a 30s high-retention intro script, and visual edit cues.",
    tags: ["youtube", "thumbnails", "packaging", "channel"],
    previewVariant: "3d-motion",
    steps: [
      "Pair short curiosity-driven titles with complementary 3-element thumbnail visuals.",
      "Script first 30 seconds to validate the thumbnail promise immediately.",
      "Outline structured mid-roll visual resets and smooth end-screen transition.",
    ],
  },
  {
    number: "49",
    slug: "check-reel-before-posting",
    title: "How to Check Any Reel Before You Post With Claude",
    categoryId: "bonus-advanced",
    categoryLabel: "BONUS — Advanced Claude Skills",
    lesson: "Lesson A.13",
    duration: "1:07",
    summary: "Automated pre-publish QA audit checking first-frame hook legibility, safe-zone overlap, loudness (-14 LUFS), and dead-air gaps.",
    whatYouGiveClaude: "Your rendered reel (`final-reel.mp4`).",
    prompt:
      "Use the check-reel-before-posting Skill. Audit final-reel.mp4 for hook clarity in frames 1–15, UI safe-zone overlap, audio loudness, and dead-air pacing.",
    tags: ["qa", "audit", "safe-zone", "pre-publish"],
    previewVariant: "client-kit",
    steps: [
      "Extract frames at 0.2s, 1.5s, and 5s and overlay Instagram/TikTok UI safe-zone guides.",
      "Measure integrated LUFS, true-peak clipping, and silence intervals >300ms.",
      "Return concrete pass/fix checklist before publishing.",
    ],
  },

  // BONUS 2 — Real Estate Skills (RE1-RE5)
  {
    number: "RE1",
    slug: "real-estate-listing-depth-reel",
    title: "Listing Depth Reel — Agent Reels With Words Behind the Agent",
    categoryId: "bonus-real-estate",
    categoryLabel: "BONUS 2 — Real Estate Skills",
    lesson: "Lesson RE1",
    duration: "1:12",
    summary: "Cut out the real estate agent per frame, place giant property stats & neighborhood headlines behind them, and layer home shots.",
    whatYouGiveClaude: "An agent walkthrough clip (`agent.mp4`), price/address specs, and 2–3 room stills.",
    prompt:
      "Use the real-estate-listing-depth-reel Skill. Cut out the agent in agent.mp4, place giant property headline typography behind them, and fly in listing spec cards.",
    tags: ["real-estate", "agent", "depth-text", "listing"],
    previewVariant: "real-estate",
    steps: [
      "Mask agent silhouette cleanly against architectural background.",
      "Render large property price, bed/bath specs, and neighborhood name behind subject.",
      "Animate subtle card pop-ins and luxury foley transitions.",
    ],
  },
  {
    number: "RE2",
    slug: "real-estate-villa-ranch-tour",
    title: "Villa & Ranch Tour — Property Tours From Raw Clips",
    categoryId: "bonus-real-estate",
    categoryLabel: "BONUS 2 — Real Estate Skills",
    lesson: "Lesson RE2",
    duration: "1:12",
    summary: "Assemble raw phone or drone property walkthrough clips into a rhythmic luxury architectural tour with speed-ramps and labels.",
    whatYouGiveClaude: "Raw phone/drone property clips and room names.",
    prompt:
      "Use the real-estate-villa-ranch-tour Skill. Edit these raw property clips into a smooth luxury villa tour with speed-ramped room transitions, minimalist labels, and warm twilight grading.",
    tags: ["real-estate", "property-tour", "drone", "speed-ramp"],
    previewVariant: "real-estate",
    steps: [
      "Stabilize handheld/gimbal clips and sequence exterior -> living -> kitchen -> pool reveal.",
      "Apply smooth speed-ramp transitions synced to beat markers.",
      "Overlay thin serif/sans room tags and architectural detail callouts.",
    ],
  },
  {
    number: "RE3",
    slug: "real-estate-listing-photos-reel",
    title: "Listing Photos Reel — Cinematic Reels From Photos Only",
    categoryId: "bonus-real-estate",
    categoryLabel: "BONUS 2 — Real Estate Skills",
    lesson: "Lesson RE3",
    duration: "1:09",
    summary: "Turn static MLS listing photos into a fluid 9:16 architectural film using 3D depth parallax, subtle light shifts, and spec overlays.",
    whatYouGiveClaude: "8–15 listing photos plus property address, price, and key stats.",
    prompt:
      "Use the real-estate-listing-photos-reel Skill. Turn these listing photos into a cinematic 22-second reel with 3D motion, sleek property specs, and luxury sound design.",
    tags: ["real-estate", "mls-photos", "parallax", "no-video"],
    previewVariant: "real-estate",
    steps: [
      "Apply subtle parallax zoom/pan motion curves across high-res interior/exterior photos.",
      "Add clean 'Just Listed' opening badge and bottom spec ticker (Beds / Baths / SqFt).",
      "Cross-dissolve and whip-pan smoothly to ambient architectural track.",
    ],
  },
  {
    number: "RE4",
    slug: "real-estate-map-floor-plan-reels",
    title: "Map & Floor Plan Reels — Neighbourhood Map + Animated Floor Plan",
    categoryId: "bonus-real-estate",
    categoryLabel: "BONUS 2 — Real Estate Skills",
    lesson: "Lesson RE4",
    duration: "1:12",
    summary: "Animate neighborhood amenity pins (schools, parks, waterfront) zooming straight into an animated blueprint floor plan reveal.",
    whatYouGiveClaude: "Property address, nearby landmarks/drive times, and floor-plan image.",
    prompt:
      "Use the real-estate-map-floor-plan-reels Skill. Build a neighborhood map zoom highlighting 4 nearby landmarks followed by an animated floor-plan line reveal for this listing.",
    tags: ["real-estate", "map", "floor-plan", "3d"],
    previewVariant: "real-estate",
    steps: [
      "Render animated map pins showing walking/driving minutes to neighborhood highlights.",
      "Transition cleanly into an animated blueprint/floor-plan outline trace.",
      "Call out square footage and room zones with subtle UI ticks.",
    ],
  },
  {
    number: "RE5",
    slug: "real-estate-agency-kit",
    title: "Real Estate Agency Kit — Every Agent, Showcase Ads, Listing Copy & Clients",
    categoryId: "bonus-real-estate",
    categoryLabel: "BONUS 2 — Real Estate Skills",
    lesson: "Lesson RE5",
    duration: "1:04",
    summary: "Unified brokerage system standardizing agent intros, Just Listed / Just Sold templates, ad hooks, and listing captions.",
    whatYouGiveClaude: "Brokerage logo, brand colors, agent roster, and listing notes.",
    prompt:
      "Use the real-estate-agency-kit Skill. Create a unified brokerage video & copy kit so every agent's listing reel, Just Sold card, and social caption shares one signature style.",
    tags: ["real-estate", "agency", "brokerage", "brand-kit"],
    previewVariant: "real-estate",
    steps: [
      "Generate shared brand header/outro templates and color tokens for all brokerage agents.",
      "Provide Just Listed / Open House / Just Sold copy-paste video prompts.",
      "Generate matching Instagram/YouTube Shorts listing descriptions automatically.",
    ],
  },
];

export const ALL_SKILLS: readonly VideoSkill[] = SKILL_SEEDS.map((seed) => ({
  id: `skill-${seed.number.toLowerCase()}`,
  number: seed.number,
  slug: seed.slug,
  title: seed.title,
  categoryId: seed.categoryId,
  categoryLabel: seed.categoryLabel,
  lesson: seed.lesson,
  duration: seed.duration,
  summary: seed.summary,
  whatYouGiveClaude: seed.whatYouGiveClaude,
  prompt: seed.prompt,
  tags: seed.tags,
  previewVariant: seed.previewVariant,
  skillMarkdown: buildSkillMarkdown(seed),
}));
