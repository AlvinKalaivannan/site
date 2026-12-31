# CLAUDE.md: alvinkalaivannan.dev

Learning mode: LIGHT

Context for any Claude session working on this repo. Read this first, then `AGENTS.md`
(Next.js 16 rules: this version differs from older training data; check
`node_modules/next/dist/docs/` before using framework APIs).

## Who this is for

- **Owner:** Alvin Kalaivannan, first-year Computer Engineering student at the University
  of Toronto. Focus: computer vision (CV) and ML. Based near Toronto (Whitby, ON).
- **Purpose:** a professional personal site that shows what he is building. Main audience
  is recruiters and founders he cold emails for **summer 2027 internships**. He's casting a
  wide net (CV, ML, software, dev tools), so the site keeps CV/ML as the sharp focus and lets
  the project list show range. Tailoring happens in each email, not on the site.
- **Positioning:** "Building CV and ML systems that flag risk before it turns into damage."
  His recent projects share that thread: Overstride (injury risk) and VSCS (collision risk).

## How Alvin likes to work

- Casual, direct, lowercase in chat. Keep replies short and concrete.
- For design or copy choices, give 2 to 4 concrete options (visual where possible), say
  which you recommend and why, then apply his pick. He likes a designer's opinion but makes
  the final call.
- He's "big on capitalization" in site copy (see Copy rules).
- Brief, straight-to-the-point copy. Nothing extra. Bold and plain, honest about being early.
- Don't overclaim. Only list tools that are actually in use; report real results.

## Stack and structure

Next.js 16.4 (App Router, Cache Components on, Partial Prefetching), React 19, Tailwind
CSS 4, TypeScript. Deployed on Vercel. shadcn-compatible (`components.json`,
`src/lib/utils.ts` `cn()`), so 21st.dev components install via `npx shadcn@latest add <url>`.
21st.dev is for structure only: strip any added component's own colors, radii, shadows and
fonts down to the tokens below.

| What | Where |
| --- | --- |
| Home copy, links, project basics | `src/content/projects.ts` (`site`, `projects`) |
| Project page text | `src/content/project-pages.ts` |
| Project page template | `src/app/projects/[slug]/page.tsx` |
| Types | `src/lib/types.ts` |
| Tokens (dark only, status colors) and motion | `src/app/globals.css` |
| Components | `src/components/` (`boxes.tsx`, `project-card.tsx`, `project-section.tsx`, `section-heading.tsx`, `scroll-progress.tsx`, `demo-video.tsx`, `stage-track.tsx`, `site-chrome.tsx`) |
| Live GitHub data | `src/lib/github.ts` |
| Webhook endpoint | `src/app/api/revalidate/route.ts` |
| Fonts (self-hosted, SIL OFL) | `src/app/fonts/` |
| Repo kit for project repos | `repo-kit/` |

Fonts are self-hosted on purpose: builds must never depend on Google Fonts.

## Design system: "ak system"

There is a matching design system artifact in claude.ai called **ak system**. This file and
`globals.css` are the source of truth for code.

**Feel:** quiet, precise, cool-toned. Light ink on blue-black. Dark only, for everyone. One accent (raspberry)
used sparingly. No shadows, no gradients, no decorative icons, no emoji.

**Palette (dark only since 2026-12-31; there is no light theme):**

| Token | Value | Use |
| --- | --- | --- |
| paper | #0b111b | page background |
| paper-raised | #131b27 | project boxes |
| line | #222c3a | hairlines, box borders |
| line-strong | #5f6b7b | control borders, link underlines |
| ink | #e8edf3 | primary text, primary button, stack chips |
| ink-muted | #9aa6b5 | secondary text |
| signal | #ff5c8f | raspberry accent: progress bar, step circles, hover |
| on-signal | #0b111b | text on signal |
| signal-ink | #ff8fb1 | link hover, focus ring |
| ok | #4cc68a | availability dot + text |

Section headings fill with a softer mix (55% signal, 45% ink): Alvin found full raspberry too
punchy on words.

**Status colors: "Calm spectrum".** One meaning per color; the word always carries the
meaning too.

| State | Bg / text | Used for |
| --- | --- | --- |
| active | #3a0f1f / #ff8fb1 | Building, In progress, Capture prep, current stage |
| partial | #14284a / #9cc0ff | Tested on fixture (partly proven) |
| waiting | #222c3a / #b4bfcc | Built, awaiting capture / blocked |
| done | #0f3220 / #7fdca6 | Complete, Demo built |

All pairs pass WCAG AA. Keep it that way when adding colors.

**Boxes:** never mixed up.
- **StackChip:** tools. Always `bg-ink text-paper`, never colored.
- **StatusBox:** where work stands. Always tinted with the Calm spectrum.
- **Project box:** `paper-raised` with a `line` border, raspberry border on hover. Used for the
  projects on the home page and the previous/next links. Text only, no pictures.
- No other boxes. Section layouts use hairlines and whitespace. Nav, GitHub and Devpost links are
  plain text (with a logo for the last two), not boxes.

**Type:** Schibsted Grotesk only (400/500/600). Hero name 72px (clamps down to 44px),
0.95 leading, -0.035em tracking. Section headings 28/34 semibold. Project names 20/28
semibold. Body 16/26, hero line 18/30. Paragraphs max 640px wide. Left-aligned everything.

**Layout:** single column, max 1080px, 16px side padding on phones, 48px from 768px.
Sections separated by 96px with a `line` hairline halfway (`sectionDivide` in
`site-chrome.tsx`). Must work at 360px wide with no horizontal scroll.

**Motion:** tied to the scroll position, so it plays backwards on the way up. CSS scroll timelines,
plus `ScrollProgress` (JS), which sets `--fill` from 0 to 1 on every `data-fill` section.
- Page intros fade in on load (`ak-intro`). Content rises 56px as it scrolls in (`ak-reveal`).
- Home hero (`ak-hero`) fills the first screen, then holds still and fades while the projects
  slide up over it. "What I'm building" must not show before scrolling.
- Section headings stay pinned and fill left to right; one finishes before the next starts.
- Thin progress bar on the right edge.
- Project pages: on finished projects the "How it works" circles and lines fill in order; skill
  chips slide in from the right one by one (`ak-slide`).
- Hover: 120 to 160ms color changes. Buttons dip to 98% while pressed.
Movement sits inside `prefers-reduced-motion: no-preference`; browsers without scroll timelines
just show the content. The pages are at their limit: don't add more motion.

**Removed on purpose (do not reintroduce):**
- The "detection frame" (raspberry corner brackets plus a mono readout label around the
  name, rows and stages). Alvin didn't like it. IBM Plex Mono went with it; there is no
  mono font on the site.
- An About section. "If they want to know more, they should meet me."
- Any mention of Crackd (his past internship). It lives on his resume only; the site is a
  fresh chapter.
- "Class of 3T0".
- A featured "demo" video box for VSCS (there's no demo yet; the stage track replaced it).

## Copy rules

- Proper capitalization everywhere: name in title case ("Alvin Kalaivannan"), headings and
  buttons in sentence case ("What I'm building", "Get in touch"), proper nouns as their
  owners write them (UofT, VSCS, PyTorch, OpenCV, MediaPipe, BananaMOV, ElevenLabs).
- Say "CV", not "computer vision", in site copy.
- Project descriptions: one line, about 10 words, what it does. Nothing else.
- Awards go on their own line under the description, never inside it.
- No labels above headings, no all caps, no numbered markers unless the content is a real
  sequence (the VSCS stages are; the project list is not).
- Buttons say what happens ("Email me"). Use `↗` only on links that leave the site.
- Facts only. No invented metrics, dates or tools. If unsure, ask Alvin.

## Current page content

Home order: nav, hero, What I'm building, Where VSCS is now, Get in touch, footer.

- **Nav:** Work, Contact, Resume ↗, in button type, in the top right corner. AK logo
  (`logo.tsx`, Alvin's own design) top left, linking home. The browser tab uses the same logo on a
  dark tile (`src/app/icon.svg`, `favicon.ico`).
- **Hero:** "Alvin Kalaivannan" with his headshot (`public/alvin.jpg`, `site.photo`) in a circle on
  the right, sized in em so it scales with the name. Line: "Computer Engineering at UofT. Building CV and ML
  systems that flag risk before it turns into damage." Buttons: Email me, Resume ↗.
  Availability: "Open to summer 2027 internships".
- **Projects** (boxes, two large then three small; each opens `/projects/[slug]`):
  - VSCS (Vehicle Scanning Collision System), Building, 2026: "Segments a scanned vehicle
    into its parts and scores collision risk for each one." Python, PyTorch, OpenCV.
  - Overstride, Demo built (done), 2026: "Measures running joint angles from video
    within 3.4° of motion capture." Python, PyTorch, AthleticsPose, MoVi, Google Colab.
    The offline demo is built; its 4-minute video (YouTube `5af0mqYFZwc`) plays on its
    project page from a "Watch demo" button (`demoVideoId` in `projects.ts`). Nothing loads from
    YouTube until it's clicked. Live streaming is deferred, so not "Complete". Injury-risk
    screening was ruled out (failed all 60 pre-registered tests), so no injury-detection
    or AUC claims on the site.
  - BananaMOV, Complete, 2026: "Generates royalty-free music for any video using a VLM
    pipeline." Award: Best Use of ElevenLabs, JAMHacks 10. Next.js, TypeScript,
    Gemini 2.5 Flash, ElevenLabs.
  - Grabby, Complete, 2025: "Counts push-ups by webcam and spends them on a robotic
    pointer." Award: 4th of 60+ teams, Scrapyard Hacks Toronto. Python, OpenCV, MediaPipe,
    Arduino, C++. Repo is a teammate's (github.com/RyanRoyc/Grabby); Alvin chose to link it.
    No Devpost page found.
  - Konnect, Complete, 2025: "Android app that notifies nearby users so they can meet up."
    Award: Best Pitch, United Hacks V5. Kotlin, Java, Android, Supabase.
- **Where VSCS is now:** "Four stages, built on a scan of a real vehicle and public driving
  datasets." Stages (numbered, raspberry bar fills up to the current one):
  1 Scan (Capture prep, current), 2 Segment (Tested on fixture), 3 Track (Built, awaiting
  capture), 4 Score (In progress). Link: Follow the build on GitHub ↗, plus "Last updated
  <date>" from the latest commit.
- **Get in touch:** "I'm looking for CV and ML internships for summer 2027. Email is the
  fastest way to reach me." Links: alvin.kalaivannan@mail.utoronto.ca (matches the
  resume; also the hero's Email me button), GitHub ↗
  (github.com/AlvinKalaivannan), LinkedIn ↗ (linkedin.com/in/alvinkalaivannan), Devpost ↗
  (devpost.com/AlvinKalaivannan), with logos from react-icons.
- **Footer:** "Alvin Kalaivannan, 2026". Nothing else (Alvin removed the "Built with" line).

## Project pages

One template for every project. Order: header (GitHub and Devpost links; demo video or 16:9 picture
beside it), three quick facts (takes in, gives back, one more), Overview, How it works, Results,
Challenges, Limits and what's next, Photos, Skills and tools, previous/next project. Sections
without content are skipped.
- To add a project: an entry in `projects.ts` plus one with the same slug in `project-pages.ts`.
- `image` in `projects.ts` is the header picture (and the video thumbnail). Only Overstride and
  BananaMOV have one so far.
- A step named after one of the project's stages shows that stage's live status (VSCS).
- Photos: strip metadata, resize, and check with anyone recognizable before using them.
- Numbers come from the project's own README or results. Konnect's text rests on the resume and the
  United Hacks V5 recap.

## Auto-updating project data

- Projects with a `repo` in `src/content/projects.ts` read `site.json` from that repo's
  root (via raw.githubusercontent.com) plus the latest commit date (GitHub API, optional
  `GITHUB_TOKEN`).
- `site.json` may set `status`, `currentStage`, and `stages[].status` (matched by name;
  can't rename or add stages). States: active, partial, waiting, done. Labels max 40 chars.
  Invalid data is ignored and the local defaults are used, so a bad file never breaks the page.
- `getProjects()` uses `"use cache"` + `cacheLife("hours")` + `cacheTag("projects")`.
  `POST /api/revalidate` verifies GitHub's `x-hub-signature-256` against
  `REVALIDATE_SECRET` and calls `revalidateTag("projects", "max")`.
- Descriptions, stacks and awards never come from repos; Alvin edits those here.
- Setup for project repos: `repo-kit/README.md`. VSCS's ready `site.json` is in
  `repo-kit/vscs/`.

## VSCS facts (for status updates)

Repo: github.com/AlvinKalaivannan/VSCS-Vehicle-Scanning-Collision-System-. Advisory-only
research prototype estimating per-component collision risk at low speed. Status lives in
`docs/STATUS.md` (Phase P1, capture prep, as of 2026-10-12). Subject vehicle is now a 2025
Toyota RAV4 (the van is the second vehicle). Phase 2 steps work on the test fixture; 3D
fusion is in review; perception is built but blocked on measuring the camera mount; the risk
sweep is a draft. Planned tools (Grounding DINO, SAM 2, COLMAP, nuScenes) aren't listed on
the site until they run on real data.

## Deployment

- Vercel project `site-vl7g` (team AK), Git-connected: every push to `main` deploys.
- Live at https://alvinkalaivannan.dev (www forwards to it). https://alvinkalaivannan.vercel.app
  still works and must not redirect: older copies of the resume and the VSCS webhook use it.
- The domain is registered at Name.com until 2027-07-10. DNS there: A records 216.198.79.1 and
  64.29.17.1, and a `www` CNAME to 1342ee1e4e1492c1.vercel-dns-017.com.
- `REVALIDATE_SECRET` is set for Production. The VSCS push webhook points at
  `https://alvinkalaivannan.vercel.app/api/revalidate` and delivers successfully.
- VSCS has `site.json` and the CLAUDE.md "Website status" section on `main`.

## Open items

- Resume: `public/resume.pdf` updated 2026-12-30: Crackd is back on it, Konnect is left
  off on purpose, graduation Apr. 2031 (still ADR bullets, UofT email, site link, phone number left out on purpose).
  Its header links alvinkalaivannan.dev; keep that when replacing the PDF.
- Header pictures for VSCS, Grabby and Konnect; a shot of BananaMOV's Studio page.
- Apiary AI was removed from the site on 2026-11-18: discontinued (goals moved to CV) and
  off the resume. Don't re-add it or show a "Discontinued" status.
- Optional: `GITHUB_TOKEN` in Vercel to raise the GitHub API rate limit.
- Possibly later: a new signature element to replace the frame, if the page feels too plain.

## Checks before every commit

`npm run lint` and `npm run build` must pass. Look at the home page and a project page at
1280px and 390px wide, scrolled top to bottom. No horizontal scroll, visible keyboard focus, contrast intact.
