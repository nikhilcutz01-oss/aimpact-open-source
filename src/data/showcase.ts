import type { VideoSkill } from "./skills";

export interface HeroMarqueeCell {
  readonly id: string;
  readonly tag: string;
  readonly headline: string;
  readonly subtext: string;
  readonly skillNumber: string;
  readonly theme:
    | "talking-head"
    | "ai-depth"
    | "doc-noir"
    | "saas-dark"
    | "real-estate"
    | "kinetic-red"
    | "collage-light"
    | "poster-cobalt";
}

export interface BeforeAfterComparison {
  readonly id: string;
  readonly num: string;
  readonly label: string;
  readonly subtitle: string;
  readonly skillNumber: string;
  readonly beforeLabel: string;
  readonly afterLabel: string;
  readonly prompt: string;
  readonly palette: {
    readonly bgTop: string;
    readonly bgBottom: string;
    readonly accent: string;
  };
  readonly captionPreview: readonly string[];
}

export interface WhoCard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly pillLabel: string;
  readonly pillAnim: "lines" | "spark" | "timeline" | "chart" | "wave" | "rec";
  readonly skillNumber: string;
}

export interface ServiceCard {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly skillNumber: string;
  readonly variant: VideoSkill["previewVariant"];
}

export interface StudioCard {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly skillNumber: string;
  readonly variant: VideoSkill["previewVariant"];
}

export interface PlaybookChapter {
  readonly chapter: string;
  readonly count: string;
  readonly categoryId?: string;
}

export const HERO_MARQUEE_CELLS: readonly HeroMarqueeCell[] = [
  {
    id: "hm-1",
    tag: "Brand reel",
    headline: "Launch in 4K",
    subtext: "Clean studio motion",
    skillNumber: "22",
    theme: "saas-dark",
  },
  {
    id: "hm-2",
    tag: "Spotlight reel",
    headline: "My name is HERA",
    subtext: "Kinetic title reveal",
    skillNumber: "08",
    theme: "kinetic-red",
  },
  {
    id: "hm-3",
    tag: "Agency reel",
    headline: "You are Growing",
    subtext: "Floating UI badges",
    skillNumber: "16",
    theme: "poster-cobalt",
  },
  {
    id: "hm-4",
    tag: "Growth reel",
    headline: "You are not here to wait",
    subtext: "Depth cutout + arrows",
    skillNumber: "15",
    theme: "ai-depth",
  },
  {
    id: "hm-5",
    tag: "Creator reel",
    headline: "Bet you can't tell",
    subtext: "Split preview + timeline",
    skillNumber: "02",
    theme: "saas-dark",
  },
  {
    id: "hm-6",
    tag: "Before & after",
    headline: "You will never be",
    subtext: "Word highlight captions",
    skillNumber: "04",
    theme: "talking-head",
  },
  {
    id: "hm-7",
    tag: "Talking head",
    headline: "Warm Espresso",
    subtext: "Calm editorial pacing",
    skillNumber: "08",
    theme: "talking-head",
  },
  {
    id: "hm-8",
    tag: "Collage edit",
    headline: "Archival Story",
    subtext: "Paper-cut layers + SFX",
    skillNumber: "40",
    theme: "collage-light",
  },
  {
    id: "hm-9",
    tag: "Story edit",
    headline: "Chapter One",
    subtext: "3D photo drift",
    skillNumber: "21",
    theme: "doc-noir",
  },
  {
    id: "hm-10",
    tag: "Documentary",
    headline: "and emotion began to flow",
    subtext: "Monochrome grain + serif",
    skillNumber: "44",
    theme: "doc-noir",
  },
  {
    id: "hm-11",
    tag: "Kinetic type",
    headline: "FASTER CUTS",
    subtext: "Beat-synced motion",
    skillNumber: "37",
    theme: "poster-cobalt",
  },
  {
    id: "hm-12",
    tag: "AI-person reel",
    headline: "CLAUDE HANDLES IT",
    subtext: "Background headline stack",
    skillNumber: "17",
    theme: "ai-depth",
  },
  {
    id: "hm-13",
    tag: "Kinetic story",
    headline: "VALUE NOT COST",
    subtext: "Animated stat callouts",
    skillNumber: "19",
    theme: "saas-dark",
  },
  {
    id: "hm-14",
    tag: "Listing reels",
    headline: "WESTSIDE VILLA",
    subtext: "Depth overlay + map pins",
    skillNumber: "RE1",
    theme: "real-estate",
  },
  {
    id: "hm-15",
    tag: "Photo collage",
    headline: "JUST LISTED",
    subtext: "Photos-only parallax",
    skillNumber: "RE3",
    theme: "real-estate",
  },
  {
    id: "hm-16",
    tag: "Motion graphics",
    headline: "3D LAPTOP",
    subtext: "Code-driven camera pan",
    skillNumber: "27",
    theme: "poster-cobalt",
  },
  {
    id: "hm-17",
    tag: "Poster style",
    headline: "THREE PANEL",
    subtext: "Triptych visual hook",
    skillNumber: "33",
    theme: "kinetic-red",
  },
  {
    id: "hm-18",
    tag: "Typography reel",
    headline: "ZERO TIMELINE",
    subtext: "Instant prompt workflow",
    skillNumber: "05",
    theme: "collage-light",
  },
];

export const BEFORE_AFTER_ITEMS: readonly BeforeAfterComparison[] = [
  {
    id: "w-intro",
    num: "01",
    label: "Intro reel",
    subtitle: "Raw clip → intro with motion graphics",
    skillNumber: "01",
    beforeLabel: "Raw clip (uncut · static)",
    afterLabel: "Intro with motion graphics",
    prompt:
      "Use the make-first-edit Skill. Turn raw.mp4 into an opening intro reel with kinetic lower-third title, punch zooms, and clean studio captions.",
    palette: { bgTop: "#13296B", bgBottom: "#060B1E", accent: "#2B74FF" },
    captionPreview: ["STOP SCROLLING", "BUILD YOUR", "OWN STUDIO"],
  },
  {
    id: "w-reel",
    num: "02",
    label: "Reel style",
    subtitle: "Plain clip → styled reel",
    skillNumber: "04",
    beforeLabel: "Plain clip (pauses · flat)",
    afterLabel: "Word-by-word styled reel",
    prompt:
      "Use the raw-to-edit Skill. Edit raw.mp4 into a finished short: cut every pause and mistake, word-by-word captions, smooth zooms. Show me the first 5 seconds first.",
    palette: { bgTop: "#1B3B96", bgBottom: "#09122B", accent: "#0055FF" },
    captionPreview: ["NO TIMELINE.", "ONE PROMPT.", "POST TONIGHT."],
  },
  {
    id: "w-podcast",
    num: "03",
    label: "Podcast",
    subtitle: "One camera → dynamic clip",
    skillNumber: "12",
    beforeLabel: "Wide static camera",
    afterLabel: "Active-speaker multi-cam",
    prompt:
      "Use the single-cam-podcast-dynamic Skill. Turn this wide static podcast clip into a vertical multi-angle edit switching smoothly to the active speaker.",
    palette: { bgTop: "#1E2A4A", bgBottom: "#070B18", accent: "#5C8DFF" },
    captionPreview: ["SPEAKER 01", "WHY CONSISTENCY", "BEATS GEAR"],
  },
  {
    id: "w-captions",
    num: "04",
    label: "Captions",
    subtitle: "Plain interview → animated captions",
    skillNumber: "05",
    beforeLabel: "Unformatted interview",
    afterLabel: "Synced active-word captions",
    prompt:
      "Use the copy-caption-style Skill. Add crisp word-highlighted captions and subtle room-tone polish across interview.mp4.",
    palette: { bgTop: "#0F2359", bgBottom: "#050917", accent: "#7FA6FF" },
    captionPreview: ["EVERY WORD", "HIGHLIGHTED", "ON BEAT"],
  },
  {
    id: "w-style",
    num: "05",
    label: "Recreated style",
    subtitle: "Plain clip → a style you like",
    skillNumber: "02",
    beforeLabel: "Unstyled talking clip",
    afterLabel: "Matched creator pacing & look",
    prompt:
      "Use the copy-editing-style Skill. Extract timing, cuts, zoom curves, and caption typography from ref.mp4 and apply them onto raw.mp4.",
    palette: { bgTop: "#1C3F9E", bgBottom: "#0A1228", accent: "#2B74FF" },
    captionPreview: ["REFERENCE", "STYLE CLONED", "100% YOURS"],
  },
  {
    id: "w-motion",
    num: "06",
    label: "Motion graphics",
    subtitle: "Raw clip → motion graphics",
    skillNumber: "37",
    beforeLabel: "Plain voice + static frame",
    afterLabel: "3D UI cards + Bezier kinetic text",
    prompt:
      "Use the premium-motion-graphics Skill. Layer crisp glass metric cards, animated counters, and smooth camera push-ins onto raw.mp4.",
    palette: { bgTop: "#102454", bgBottom: "#050810", accent: "#0055FF" },
    captionPreview: ["4.8× FASTER", "ZERO KEYFRAMES", "PURE CODE"],
  },
  {
    id: "w-brand",
    num: "07",
    label: "Brand launch",
    subtitle: "Raw clip → brand launch reel",
    skillNumber: "22",
    beforeLabel: "Plain product screen capture",
    afterLabel: "Commercial brand launch spot",
    prompt:
      "Use the brand-ads-from-website Skill. Build a sharp 20-second brand launch commercial with 3D device frames, headline slams, and riser SFX.",
    palette: { bgTop: "#16358A", bgBottom: "#060B1E", accent: "#A7BFFF" },
    captionPreview: ["INTRODUCING", "VERSION 2.0", "LIVE NOW"],
  },
];

export const WHO_MARQUEE_CARDS: readonly WhoCard[] = [
  {
    id: "who-1",
    title: "Personal brands",
    description: "Become the voice people quote.",
    pillLabel: "Captions",
    pillAnim: "lines",
    skillNumber: "04",
  },
  {
    id: "who-2",
    title: "Content creators",
    description: "Publish bigger. Stop letting editing eat your life.",
    pillLabel: "1 prompt",
    pillAnim: "spark",
    skillNumber: "45",
  },
  {
    id: "who-3",
    title: "Faceless page owners",
    description: "Documentaries, stories, education, AI-powered brands. No face required.",
    pillLabel: "Client edits",
    pillAnim: "timeline",
    skillNumber: "40",
  },
  {
    id: "who-4",
    title: "Founders & entrepreneurs",
    description: "Get in front of the people who should know your name.",
    pillLabel: "Brand videos",
    pillAnim: "chart",
    skillNumber: "23",
  },
  {
    id: "who-5",
    title: "E-commerce owners",
    description: "Product ads and demos that sell the way your product deserves.",
    pillLabel: "Clips",
    pillAnim: "wave",
    skillNumber: "41",
  },
  {
    id: "who-6",
    title: "Agencies & freelancers",
    description: "Ship faster. Take on more creative work. Kill your production bottleneck for good.",
    pillLabel: "Reels",
    pillAnim: "rec",
    skillNumber: "36",
  },
];

export const ALSO_FOR_TAGS: readonly string[] = [
  "digital product sellers",
  "real estate agents",
  "coaches & consultants",
  "affiliate marketers",
  "local businesses",
  "influencers",
  "complete beginners",
];

export const SERVICE_CARDS: readonly ServiceCard[] = [
  {
    id: "svc-1",
    title: "Listing Reels",
    category: "Real estate",
    skillNumber: "RE1",
    variant: "real-estate",
  },
  {
    id: "svc-2",
    title: "Talking-Head Reels",
    category: "Coaches + experts",
    skillNumber: "08",
    variant: "talking-head",
  },
  {
    id: "svc-3",
    title: "Motion Graphics",
    category: "Animations",
    skillNumber: "37",
    variant: "3d-motion",
  },
  {
    id: "svc-4",
    title: "App Promos",
    category: "SaaS + startups",
    skillNumber: "25",
    variant: "saas-ad",
  },
  {
    id: "svc-5",
    title: "Interview Edits",
    category: "Founders + podcasts",
    skillNumber: "13",
    variant: "style-copy",
  },
];

export const STUDIO_MARQUEE_CARDS: readonly StudioCard[] = [
  {
    id: "st-1",
    title: "Become the face of your industry.",
    caption: "Talking-head videos, educational content, podcast clips, personal-brand reels.",
    skillNumber: "08",
    variant: "talking-head",
  },
  {
    id: "st-2",
    title: "Look like a professional from day one.",
    caption: "Editing styles, captions, visual transformations, polished workflows.",
    skillNumber: "04",
    variant: "style-copy",
  },
  {
    id: "st-3",
    title: "Make your products impossible to ignore.",
    caption: "Product ads, commercial videos, promo campaigns, brand launches.",
    skillNumber: "22",
    variant: "saas-ad",
  },
  {
    id: "st-4",
    title: "Stop the scroll.",
    caption: "3D animations, map reels, motion graphics, cinematic scenes.",
    skillNumber: "29",
    variant: "3d-motion",
  },
  {
    id: "st-5",
    title: "Never go quiet again.",
    caption: "Workflows built to support regular publishing and audience growth.",
    skillNumber: "39",
    variant: "growth-carousel",
  },
  {
    id: "st-6",
    title: "Build brands without showing your face.",
    caption: "Faceless documentaries, AI-powered stories, cinematic narratives.",
    skillNumber: "40",
    variant: "doc-vox",
  },
];

export const PLAYBOOK_CHAPTERS: readonly PlaybookChapter[] = [
  { chapter: "1. Getting Started", count: "3 lessons · 4 min" },
  { chapter: "2. Essential Video Editing", count: "7 lessons · 7 min", categoryId: "essential-editing" },
  { chapter: "3. Talking-Head & YouTube Editing", count: "7 lessons · 16 min", categoryId: "talking-head-youtube" },
  { chapter: "4. Faceless & AI Video Creation", count: "13 lessons · 32 min", categoryId: "faceless-ai" },
  { chapter: "5. Video Ads & Commercial Editing", count: "4 lessons · 7 min", categoryId: "ads-commercial" },
  { chapter: "6. 3D & Motion Graphics", count: "10 lessons · 14 min", categoryId: "3d-motion" },
  { chapter: "7. Content & Audience Growth", count: "11 lessons · 13 min", categoryId: "content-growth" },
  { chapter: "8. Freelancing & Client Systems", count: "10 lessons · 12 min", categoryId: "freelancing-clients" },
  { chapter: "Bonus Libraries", count: "3 open-source packs" },
  { chapter: "BONUS — Advanced Claude Skills", count: "13 lessons · 14 min", categoryId: "bonus-advanced" },
  { chapter: "BONUS 2 — Real Estate Skills", count: "5 lessons · 6 min", categoryId: "bonus-real-estate" },
];
