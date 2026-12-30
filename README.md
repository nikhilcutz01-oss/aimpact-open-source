# AIMPACT MOTION — Open-Source, Paywall-Free Clone

Maintained by **Nikhil** ([@nikhilcutz01-oss](https://github.com/nikhilcutz01-oss)) · Repository: [`nikhilcutz01-oss/aimpact-open-source`](https://github.com/nikhilcutz01-oss/aimpact-open-source)

A complete, 100% unlocked, copy-pasteable Next.js + Tailwind CSS + Framer Motion clone of `aimpact.now` with zero paywalls, zero login gates, and zero tracking scripts.

---

## Features
- **54 Unlocked Claude Skills (`01`–`49` + `RE1`–`RE5`)**: Live keyword search, 9 chapter filters, inline `SKILL.md` code viewer, full Skill Inspector modal, and one-click **Copy Prompt** / **Copy SKILL.md** buttons.
- **Interactive Before & After `<canvas>` Wipe Comparator**: Drag or use keyboard arrows across 7 style comparisons (`01 Intro reel` – `07 Brand launch`).
- **2-Mode Savings & Agency Calculator**: Live range sliders for personal video volume and client/agency estimates.
- **Unlocked Complete Skills Playbook Modal**: All 4 Playbook index pages plus copy-paste prompt cards with zoom controls.
- **Zero Tracking & Zero Paywalls**: Zero `fbclid` handlers, zero analytics pixels, zero checkout links, and zero scarcity popups.

---

## Project Structure
```text
src/
├── app/
│   ├── globals.css          # Theme tokens (#F2F5FA, #E7ECF5, #0A1228, #0055FF) & keyframes
│   ├── layout.tsx           # Self-hosted Inter, Instrument Serif, Anton, JetBrains Mono fonts
│   └── page.tsx             # Assembled modular landing experience & modals
├── components/
│   ├── icons/Icons.tsx      # Custom SVG icon set & BrandLockup
│   ├── modals/              # PlaybookModal, SkillInspectorModal, DocInfoModal
│   ├── sections/            # Modular page sections (Hero, Skills, Proof, Reviews, FAQ, etc.)
│   └── ui/                  # CopyButton, ReelPreview, ScrollProgressBar, Reveal, PrimaryButton
└── data/
    ├── skills.ts            # All 54 Skills, categories, prompts, and SKILL.md templates
    ├── showcase.ts          # 18 Hero marquee styles, 7 Before/After presets, Playbook chapters
    └── sections.ts          # Section copy, 8 reviews, 17 FAQs, and documentation modals
```

---

## Run Locally

```bash
git clone https://github.com/nikhilcutz01-oss/aimpact-open-source.git
cd aimpact-open-source
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploy for Free

### Option 1: 1-Click Deploy on Vercel (Recommended)
Vercel supports Next.js App Router out of the box with zero configuration:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fnikhilcutz01-oss%2Faimpact-open-source)

Or manually:
1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub (`nikhilcutz01-oss`).
2. Import `nikhilcutz01-oss/aimpact-open-source`.
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.

### Option 2: Free Hosting on GitHub Pages (Static Export)
Because this app has zero server-side secrets or databases, it can also be exported as pure static HTML/CSS/JS:

1. In `next.config.ts`, add `output: "export"` and `basePath: "/aimpact-open-source"` (plus prefix `/images/...` if deploying under a subpath rather than a custom domain).
2. Run `npm run build` (outputs static files to `./out`).
3. Push to GitHub and go to **Settings → Pages → Build and deployment → Source: GitHub Actions** (using the Next.js static workflow).

---

## License
MIT © 2026 [Nikhil (`nikhilcutz01-oss`)](https://github.com/nikhilcutz01-oss)
