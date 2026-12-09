# LeaCon 2.0 — Design & Structure

> The complete design and implementation reference for the LeaCon 2.0 official
> website, as it exists in this repository.
>
> Concept: **FRAMES** (blueprint v3.1) — the site behaves like a photographic
> roll of an event, not a generic conference landing page.

---

## 1. Project at a glance

| Item | Value |
| --- | --- |
| Product | Official website for LeaCon 2.0 |
| Organiser identity | AIESEC in Saegis |
| Tagline | “A youth leadership experience.” |
| Concept | FRAMES — a photographic, editorial record of the event |
| Type | Five-route static marketing site plus a 404 |
| Stack | React 19, TypeScript 5.9, Vite 7, React Router 7, GSAP 3 |
| Backend | None — no server, database, auth, forms, payments or shop |
| Rendering | Client-side SPA, statically hosted |
| Package version | `2.0.0` |

### What the site is for

1. Explain what LeaCon 2.0 is and why it exists.
2. Present the four programme experiences honestly.
3. Introduce the team once the roster is approved.
4. Point every registration action at one official external link.
5. Never invent a date, venue, fee, deadline, speaker, partner or testimonial.

### What the site deliberately is not

- Not a shop — no merchandise, cart, product data or shop route.
- Not a form — it never collects personal details.
- Not a countdown or hype page — unconfirmed facts stay unconfirmed.
- Not a template — every page has an editorial composition rather than a
  repeated card grid.

---

## 2. Design intent

The visual language is built from a small set of recurring ideas:

| Idea | Expression |
| --- | --- |
| **The frame** | The recurring object: 35 mm-style wireframes, framed photographs, true frame counters (`03 / 12`), green label tabs. Never a camera icon. |
| **The roll** | Content is arranged like a photographic contact sheet or film strip, in the order it happened. |
| **Editorial asymmetry** | 7/5, 8/4, 3/9 and offset 12-column compositions. No equal card grids. |
| **Paper and forest** | Two dominant surfaces alternate to pace the page; green is an accent, not a background. |
| **Honest absence** | When a fact or photograph does not exist, the section hides or states that it is pending. Nothing is faked. |
| **Quiet motion** | Movement reveals content that is already in the HTML. It never hides information or traps the visitor. |

---

## 3. Technology stack

| Layer | Choice | Notes |
| --- | --- | --- |
| UI | React 19 | Function components and hooks only |
| Language | TypeScript 5.9 | `strict`, `noUnusedLocals`, `noUnusedParameters` |
| Build | Vite 7 | ES2020 target, CSS minification, no source maps |
| Routing | React Router 7 | `BrowserRouter`, nested `Layout` route |
| Animation | GSAP 3 | Core + ScrollTrigger + Flip |
| Fonts | `@fontsource/raleway`, `@fontsource-variable/archivo` | Self-hosted, no external font request |
| Styling | Hand-written CSS with custom properties | No CSS framework, no CSS-in-JS |
| QA | Python + Playwright scripts | Screenshots, overflow, console, focus, a11y |

### Why there is no state library

The site has no server state and almost no client state. The only shared
client state is motion preference (`MotionProvider`) and the entry-sequence
handoff (`motion/entry.ts`). Everything else is route-local or derived from
static data files.

---

## 4. Repository structure

```
LeaCon-2.0-official-Website/
├─ index.html                  Document shell, meta tags, OG/Twitter tags
├─ package.json                Scripts and dependencies
├─ package-lock.json
├─ vite.config.ts              React plugin, ES2020 build, CSS minify
├─ tsconfig.json               Project references
├─ tsconfig.app.json           Strict app compiler options
├─ tsconfig.node.json          Config-file compiler options
├─ README.md                   Operational readme
├─ DESIGN.md                   This document
├─ LICENSE
│
├─ public/                     Served verbatim at the site root
│  ├─ _redirects               SPA fallback for Netlify / Cloudflare Pages
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ images/
│     └─ README.md             Image drop-in rules and expected folders
│
├─ scripts/                    Playwright QA and capture utilities
│  ├─ a11y_check.py            Tab order, skip link, menu, reduced motion
│  ├─ capture_all.py           Route × viewport screenshots + overflow/console
│  ├─ entry_shot.py            Entry sequence mid-run
│  ├─ focus_probe.py           Focus visibility, SPA focus, deep links
│  ├─ mark_probe.py            Footer wordmark cut against real display font
│  ├─ menu_shot.py             Mobile menu overlay capture
│  ├─ qa_check.py              Route × viewport QA sweep
│  ├─ shoot_sections.py        Section-level captures
│  └─ shot.py                  One-off screenshot helper
│
├─ src/
│  ├─ main.tsx                 Font imports, CSS imports, React root, provider
│  ├─ App.tsx                  Route table
│  ├─ vite-env.d.ts
│  │
│  ├─ components/              Reusable UI and behaviour
│  │  ├─ AccentBlock.tsx       Green highlight rectangle beside a word
│  │  ├─ ChapterIndex.tsx      Sticky programme index with sliding marker
│  │  ├─ ContactSheet.tsx      Irregular LeaCon 1.0 archive grid
│  │  ├─ Content.tsx           InfoList, FaqAccordion, RegisterCta, PartnerList
│  │  ├─ Details.tsx           Sri Lanka clock, click-to-copy email
│  │  ├─ EntrySequence.tsx     First-visit frame / counter / split exit
│  │  ├─ Frame.tsx             One numbered photograph frame
│  │  ├─ FrameStrip.tsx        Horizontally scrollable roll + lightbox
│  │  ├─ FrameWireframe.tsx    Shared 35 mm-style SVG frame
│  │  ├─ HandNote.tsx          Handwritten note + drawn arrow/underline
│  │  ├─ Layout.tsx            Chrome, focus/scroll reset, page wipe
│  │  ├─ Lightbox.tsx          Native dialog + Flip open/close
│  │  ├─ MaskedHeading.tsx     Line-by-line display reveal
│  │  ├─ MenuOverlay.tsx       Full-screen mobile menu dialog
│  │  ├─ PageWipe.tsx          Green route-transition panel
│  │  ├─ SiteFooter.tsx        Forest footer with motion control
│  │  ├─ SiteHeader.tsx        Fixed masthead with theme awareness
│  │  └─ TeamProfile.tsx       One person: portrait, name, role, bio
│  │
│  ├─ config/
│  │  └─ site.ts               Edition, tagline, CTA/contact state, assets, nav
│  │
│  ├─ data/                    All publishable facts
│  │  ├─ faq.ts                Register questions, built from current state
│  │  ├─ gallery.ts            LeaCon 1.0 photographs (empty until supplied)
│  │  ├─ notes.ts              Six handwritten margin notes
│  │  ├─ partners.ts           Confirmed partners (empty until approved)
│  │  ├─ programme.ts          Four programme blocks + recognition
│  │  ├─ strings.ts            Pending-state copy
│  │  └─ team.ts               Confirmed roster (empty until approved)
│  │
│  ├─ hooks/
│  │  └─ usePageMeta.ts        Per-route title and meta description
│  │
│  ├─ motion/
│  │  ├─ MotionProvider.tsx    GSAP registration, motion switches, hook
│  │  └─ entry.ts              Entry-sequence state + session flag
│  │
│  ├─ pages/
│  │  ├─ HomePage.tsx          Seven-section opening scene
│  │  ├─ AboutPage.tsx         Six-section long-form feature
│  │  ├─ TeamPage.tsx          People page with honest empty state
│  │  ├─ EventPage.tsx         Programme, archive, practical information
│  │  ├─ RegisterPage.tsx      One action + verified questions
│  │  └─ NotFoundPage.tsx      404 inside the same design language
│  │
│  └─ styles/
│     ├─ tokens.css            The design contract
│     ├─ base.css              Reset, type, grid, buttons, shared patterns
│     ├─ chrome.css            Header, menu, footer, entry, wipe, wireframe
│     ├─ home.css              Home-specific layout
│     ├─ pages.css             Inner-page layout + shared page components
│     └─ licensed-fonts.css    Optional Lemon Milk / AndYou @font-face block
│
├─ qa/                         Generated screenshots and report.json
└─ dist/                       Generated production build
```

`node_modules/`, `dist/` and `qa/` are generated and are not part of the
hand-authored source.

---

## 5. Application architecture

### Boot sequence

```
index.html
  └─ src/main.tsx
      ├─ import Raleway + Archivo (self-hosted)
      ├─ import tokens → base → chrome → home → pages CSS
      ├─ add .js class to <html>
      └─ <StrictMode>
           └─ <MotionProvider>        owns reduced-motion + pause state
                └─ <App>              BrowserRouter + route table
                     └─ <Layout>      chrome + <Outlet> + page wipe
```

### Route tree

```
BrowserRouter
└─ <Layout>                         SiteHeader / <main> / SiteFooter / PageWipe
   ├─ "/"          → HomePage
   ├─ "/about"     → AboutPage
   ├─ "/team"      → TeamPage
   ├─ "/event"     → EventPage
   ├─ "/register"  → RegisterPage
   └─ "*"          → NotFoundPage
```

### Runtime responsibilities

| Layer | Responsibility |
| --- | --- |
| `main.tsx` | Fonts, global CSS order, React root, motion provider |
| `App.tsx` | Route definitions only |
| `Layout.tsx` | Skip link, chrome, route-change scroll/focus reset, ScrollTrigger refresh, page wipe |
| Page component | Section composition and page-local animation |
| Data/config module | Every fact and every optional asset |
| Presentational component | One pattern, no business facts |
| `MotionProvider` | Decides whether any animation may run |
| CSS | All visual design, responsive behaviour and theme surfaces |

### Data flow

```
src/config/site.ts ──────┬─→ SiteHeader / SiteFooter / CTAs
                         ├─→ Page copy and navigation
                         └─→ assets map ─→ conditional media slots

src/data/*.ts ───────────┴─→ Pages ─→ Components ─→ DOM

src/motion/* ────────────┬─→ MotionProvider ─→ every animated component
                         └─→ entry.ts ─→ EntrySequence + Home hero handoff
```

No component owns an event fact. A component may own layout, interaction or
animation state, never a date, price, name or slogan.

---

## 6. Routes and page structure

| Route | Page | Surface rhythm | Primary job |
| --- | --- | --- | --- |
| `/` | Home | paper → paper → paper → forest* → paper → paper* → forest | Set the idea, show the programme shape, close with registration |
| `/about` | About Us | paper → paper → paper → paper → forest → paper | Explain the purpose and the two-edition journey |
| `/team` | Team | paper → paper* → forest* → paper | Introduce the people or state honestly that they are pending |
| `/event` | Event | forest → paper → paper → forest* → paper* → paper → forest | Programme, archive, recognition and practical details |
| `/register` | Register Now | forest → paper → paper | One registration action and verified questions |
| `*` | 404 | paper | Recover gracefully inside the same design language |

`*` = conditional or roster-dependent section that may not render.

### 6.1 Home (`/`)

**Title:** `LeaCon 2.0 — A youth leadership experience.`

| # | Section | Theme | Composition |
| --- | --- | --- | --- |
| 1 | Hero | paper | 7/5 grid. Edition tag, three-line masked headline “Leadership, in real life.”, lede, Register/Event actions, live Sri Lanka clock, scroll cue. Optional portrait photograph with hand note. A duplicated paper headline is clipped to the photo so letters flip where they cross it. |
| 2 | The idea | paper | 8/4 grid. Large statement on the left, supporting paragraph on the right. |
| 3 | What happens at LeaCon | paper | Editorial spread, not cards: a full-width lead item, then three deliberately different shapes — an offset item, a typographic “oGX” panel, and a low-set pair item. Each links to its Event anchor. |
| 4 | LeaCon 1.0 — the memory | forest | Conditional on `leaconOneGallery`. A horizontal roll with true frame counter and lightbox. Hidden entirely when no photographs exist. |
| 5 | The people behind it | paper | 6-column text block with a pending line and a route to `/team`. |
| 6 | Partners | paper | Conditional on `partners.length`. A simple approved-logo row. |
| 7 | Closing scene | forest | Large “Join us at LeaCon 2.0.” statement with accent block, registration copy and paper button. The block’s top edge rises into view with a scrubbed clip-path. |

### 6.2 About Us (`/about`)

**Title:** `About Us — LeaCon 2.0`

| # | Section | Theme | Composition |
| --- | --- | --- | --- |
| 1 | Opening | paper | 7/4/… grid. “Why we come together.” plus optional portrait feature photograph and a lede. |
| 2 | The story | paper | Asymmetric article at columns 2–8, margin note at 10–12. Covers what LeaCon is, who it is for and the recognition model. Optional small moment photograph. |
| 3 | The purpose | paper | Three full-width rows: **Learning** (solid), **Connection** (outlined), **Leadership** (forest). Each word has a green accent block; each row has a short explanation. |
| 4 | The human element | paper | 8-column statement and paragraph about the conversations between sessions. |
| 5 | The journey | forest | Two-node timeline on a 4px line. The SVG line draws left to right once; nodes are `1.0` and `2.0` in outlined display type. |
| 6 | Closing | paper | “Two editions. One direction.” with Event and Register routes. |

### 6.3 Team (`/team`)

**Title:** `Team — LeaCon 2.0`

| # | Section | Theme | Composition |
| --- | --- | --- | --- |
| 1 | Opening | paper | “The people behind the movement.” over an optional 21:9 group photograph. A measured duplicate headline flips to paper where it crosses the photo. |
| 2a | Empty state | paper | When `team.length === 0`: pending headline, long honest explanation and a Register button. No invented people or stand-in portraits. |
| 2b | Leadership | paper | When a roster exists: two large 4:5 portraits in a 2-column grid, second one offset downward. |
| 2c | Organising committee | paper | Three-column grid with deliberate vertical offsets (`--2`, `--4`, `--5`) so it reads like pinned frames, not a card grid. |
| 3 | The collective | forest | “We did this together.” with an accent block. Only renders on the roster path. |
| 4 | Closing | paper | Route to Event and Register. |

`TeamProfile` shows a 4:5 portrait, name, confirmed role and optional bio. The
bio sits over the portrait on hover/focus on pointer devices and sits plainly
below it on touch and small screens.

### 6.4 Event (`/event`)

**Title:** `Event — LeaCon 2.0`

| # | Section | Theme | Composition |
| --- | --- | --- | --- |
| 1 | Opening | forest | 8/4 grid. “LeaCon 2.0” display title, description, paper Register button, hand note. Optional archive photograph strip. |
| 2 | Overview | paper | Four-column `InfoList`: Date, Venue, Audience, Registration. Each unconfirmed value states its pending status. |
| 3 | Programme | paper | 3/9 grid. Sticky `ChapterIndex` on the left, four programme blocks plus recognition on the right. |
| 4 | LeaCon 1.0 archive | forest | Conditional. 12-column irregular contact sheet with a lead frame and clip-path reveals. |
| 5 | Partners | paper | Conditional on confirmed partners. |
| 6 | Practical information | paper | 5/6 grid: intro on the left, `InfoList` on the right (Venue, Schedule, Requirements, Fees, Contact). |
| 7 | Registration CTA | forest | “Register for LeaCon 2.0.” with `RegisterCta`. |

**Programme blocks** (in order, and in the chapter index):

| # | id | Index label | Content |
| --- | --- | --- | --- |
| 01 | `leadership-sessions` | Leadership sessions | Teamwork, adaptability, problem-solving, personal branding |
| 02 | `outbound-training` | Outbound training | Tasks that change while being solved |
| 03 | `ogx` | oGX | Global exchange exploration |
| 04 | `delegate-engagement` | Delegate engagement | Participation that recognition is built on |
| 05 | `most-engaging-delegate` | Most Engaging Delegate | Proposed recognition: sub-activity score, product engagement, social echo |

Each block has an outlined chapter number that fills on entry, a masked title
and optional photograph. `ogx` intentionally runs at a larger display size.

### 6.5 Register Now (`/register`)

**Title:** `Register Now — LeaCon 2.0`

| # | Section | Theme | Composition |
| --- | --- | --- | --- |
| 1 | The one action | forest | 7/4 grid. “Register for LeaCon 2.0.”, honest copy, `RegisterCta`, and a bordered details rail. Only confirmed detail rows render; otherwise the rail says details are pending. |
| 2 | Questions | paper | 5/6 grid. Intro on the left, FAQ accordion on the right, then contact block with click-to-copy email and Sri Lanka clock. |
| 3 | Closing route | paper | “Everything the event publishes sits on one page.” plus a route to `/event`. |

There is no local form and no success state. With `registrationUrl` set, the
CTA becomes an external link that opens in a new tab with a visible note.

### 6.6 404 (`*`)

One paper section: “404 — not in the roll”, a three-line display headline,
an explanation, and recovery routes to Home, Register and About.

---

## 7. Design system

The design contract lives in `src/styles/tokens.css`. No component declares
its own colour, spacing, radius or duration.

### 7.1 Colour

| Token | Value | Role |
| --- | --- | --- |
| `--green` | `#166534` | Links, markers, buttons, accents, wireframe on paper |
| `--forest` | `#123B2A` | Dramatic sections, footer, entry, lightbox, menu |
| `--paper` | `#F6F2E9` | Main page surface |
| `--white` | `#FFFFFF` | Selection text and small inversions |
| `--ink` | `#171A17` | Body text on paper |
| `--grey` | `#5B635C` | Secondary text on paper (5.5:1) |
| `--on-forest` | `var(--paper)` | Primary text on forest |
| `--on-forest-dim` | `rgba(246,242,233,.72)` | Secondary text on forest |
| `--line` | `rgba(23,26,23,.18)` | 2px rules on paper |
| `--line-strong` | `rgba(23,26,23,.42)` | Stronger rules |
| `--line-on-forest` | `rgba(246,242,233,.28)` | Rules on forest |
| `--plate-paper` | `#EFE9DC` | Recessed photo plate on paper |
| `--plate-forest` | `#0E3123` | Recessed photo plate on forest |

**Surface ratio:** paper ≈ 60%, forest ≈ 30%, green ≈ 8%. Green is used as
ink, rules and small blocks — not as a large background.

**The only gradient** is the text scrim over photographs:

```
linear-gradient(to top,
  rgba(18,59,42,.82) 0%,
  rgba(18,59,42,.55) 42%,
  rgba(18,59,42,0) 100%)
```

**Contrast deviation:** literal green strokes and active bars on forest sit at
roughly 1.75:1. The build therefore uses paper for outlines, active menu bars
and focus rings on forest. This is deliberate and documented in `chrome.css`.

### 7.2 Typography

| Token | Stack / size | Use |
| --- | --- | --- |
| `--font-display` | `"Lemon Milk", "Archivo Variable", "Arial Black", sans-serif` | All display headings |
| `--font-text` | `"Raleway", "Helvetica Neue", Arial, sans-serif` | Body, labels, UI |
| `--font-hand` | `"AndYou", "Segoe Script", cursive` | Six handwritten margin notes |
| `--fs-hero` | `clamp(3.5rem, 6.4vw, 7rem)` | Home hero |
| `--fs-hero-mobile` | `clamp(1.9rem, 8.2vw, 2.8rem)` | Mobile hero override |
| `--fs-page` | `clamp(2.8rem, 5.2vw, 5.5rem)` | Page titles |
| `--fs-statement` | `clamp(1.6rem, 3.2vw, 3.2rem)` | Pull statements |
| `--fs-pillar` | `clamp(2.2rem, 4.4vw, 4.5rem)` | Purpose words |
| `--fs-section` | `clamp(1.7rem, 2.6vw, 2.6rem)` | Section headings |
| `--fs-label` | `0.75rem` (12px) | Uppercase labels, 0.1em tracking |
| `--fs-body` | `1.0625rem` (17px) | Body text, 1.65 line-height |
| `--fs-body-m` | `1rem` (16px) | Mobile body |

Display headings are uppercase, weight 700, line-height `1.02`, tracking
`-0.01em`, with `text-wrap: balance`. Display sizes are chosen so the longest
word in a heading fits its column.

**Font reality:** Lemon Milk and AndYou are licensed and are **not** in this
repository. The recorded interim display fallback is Archivo Variable, with
Arial Black behind it. The site never claims the licensed fonts are loaded.
`licensed-fonts.css` contains the ready-to-enable `@font-face` block.

### 7.3 Spacing

| Token | Value |
| --- | --- |
| `--sp-1` | 4px |
| `--sp-2` | 8px |
| `--sp-3` | 12px |
| `--sp-4` | 16px |
| `--sp-5` | 24px |
| `--sp-6` | 32px |
| `--sp-7` | 48px |
| `--sp-8` | 72px |
| `--sp-9` | 112px |
| `--sp-10` | 168px |

Section rhythm: `clamp(72px, 9vw, 168px)` block padding; tight sections
`clamp(56px, 6vw, 112px)`. Opening sections add
`clamp(120px, 16vh, 180px)` top padding to clear the fixed masthead.

### 7.4 Form

| Property | Rule |
| --- | --- |
| Radius | `0` — the only radius in the build |
| Border | `2px` solid |
| Shadow | None (focus uses an outline, not a shadow) |
| Gradients | Only the photograph text scrim |
| Photo frames | 2px ink border, no radius |
| Buttons | Square, solid green on paper, paper on forest |
| Cards | None — information sits in rules and grids |

### 7.5 Layout grid

| Token | Value |
| --- | --- |
| `--gutter` | `clamp(20px, 4vw, 64px)` |
| `--col-gap` | 24px desktop / 16px mobile |
| `--maxw` | 1600px |
| `--header-h` | 80px desktop / 64px mobile |
| `--header-h-compact` | 64px desktop / 56px mobile |
| `--measure` | 62ch |

The base grid is 12 columns: `repeat(12, minmax(0, 1fr))`. Page compositions
use explicit spans rather than a uniform card layout.

### 7.6 Recurring graphic objects

| Object | Description |
| --- | --- |
| **Frame wireframe** | 400×300 SVG: outer edge, image area, four square perforations and a label tab. Stroke only. Paper on forest, green on paper. |
| **Photo frame** | A real image with a 2px border, a green “Frame” tab and a true `Frame 03 / 12 — LeaCon 1.0` caption. |
| **Bracket controls** | `[ Menu ]`, `[ < ]`, `[ > ]`, `[ Close ]`, `[ Pause motion ]`. Brackets also slide in around nav links on hover/focus. |
| **Accent block** | A solid green rectangle beside a word in a statement. No text; never covers a letter. Maximum two per statement. |
| **Hand note** | Real short text in the hand face beside a drawn arrow or underline. Six on the whole site; never carries required information. |
| **Chapter number** | Large outlined number that fills solid green when its block enters view. |

### 7.7 Responsive behaviour

| Breakpoint | Behaviour |
| --- | --- |
| `≥ 1024px` | Inline nav, sticky chapter index, asymmetric multi-column layouts, full display sizes |
| `≤ 1023px` | Inline nav becomes `[ MENU ]`; chapter index becomes a static chip row; page columns collapse to full width; Team grids tighten |
| `≤ 767px` | Single-column grids; mobile type scale; header 56px; team bios become static; contact sheet drops from 12 to 6 columns; openings use header-height padding |
| `hover: none` | Team bio is always visible instead of hover-revealed |
| `prefers-reduced-motion: reduce` | Smooth scrolling and transitions disabled; animation setup never runs |

The header compacts from 80px to 64px (desktop) after 16px of scroll. Its
colour is driven by a probe 40px below the top edge: it reads the
`data-theme` of whichever section sits under it and flips between paper and
forest chrome.

---

## 8. Component catalogue

### Global chrome

| Component | Responsibility | Key behaviour |
| --- | --- | --- |
| `Layout` | Page shell | Skip link, header, main, footer, page wipe; resets scroll and moves focus on route change; refreshes ScrollTrigger after paint |
| `SiteHeader` | Fixed masthead | Theme probe, scroll compaction, active nav underline, bracket hover/focus, `[ MENU ]` below 1024px |
| `MenuOverlay` | Mobile menu | Native `<dialog>`, focus trap and return, scroll lock, wipe-open animation, large masked links, wireframe aside, clock and email |
| `SiteFooter` | Forest footer | Giant clipped `LEACON 2.0` mark, page links, confirmed socials, registration status, motion toggle, clock, copy email, identity line |
| `PageWipe` | Route transition | Intercepts internal link clicks only; green panel wipes in the direction of navigation depth; 240ms crossfade when motion is off |

### Typography and motion primitives

| Component | Responsibility |
| --- | --- |
| `MaskedHeading` | Splits a heading into masked lines; animates each line from `translateY(105%)` to its HTML position |
| `AccentBlock` | Green rectangle that slides in beside a word |
| `HandNote` | Handwritten text plus an SVG arrow/underline drawn by stroke dash offset |
| `FrameWireframe` | Shared static or self-drawing 35 mm frame |
| `EntrySequence` | First-visit overlay: frame draw, counter, Enter/Skip, split exit |
| `ChapterIndex` | Sticky programme index with IntersectionObserver active state and sliding marker |

### Media

| Component | Responsibility |
| --- | --- |
| `Frame` | One photograph: aspect ratio, hit target, image, green tab, caption, true frame number |
| `FrameStrip` | Native horizontal roll with drag, swipe, arrows, arrow keys, centred-frame emphasis and lightbox |
| `ContactSheet` | Irregular 12-column archive grid with staggered clip-path reveals |
| `Lightbox` | Native dialog; Flip open from the clicked image and back; arrow keys and swipe; frame counter and caption |
| `TeamProfile` | 4:5 portrait frame, name, role, optional bio and social link |

### Content and utility

| Component | Responsibility |
| --- | --- |
| `InfoList` | Definition-list of practical facts; 1, 2 or 4 columns; pending or omitted rows |
| `FaqAccordion` | One-open-at-a-time accordion with `aria-expanded` and animated height |
| `RegisterCta` | External registration link when confirmed, honest pending state otherwise |
| `PartnerList` | Confirmed logos/names only; renders nothing when empty |
| `ClockText` | Live `Asia/Colombo` time, updated every 15 seconds |
| `CopyEmail` | Click-to-copy address with visible “Copied” state and live-region announcement |
| `usePageMeta` | Sets document title and meta description per route |

---

## 9. Motion system

### 9.1 The two switches

All motion is gated by `MotionProvider`:

1. **Operating system** — `prefers-reduced-motion: reduce`.
2. **Visitor control** — `[ Pause motion ]` in the footer, persisted in
   `localStorage` under `leacon-motion`.

`enabled = !paused && !systemReduce`. When `enabled` is false, no GSAP setup
runs. Because every effect animates *from* a hidden state, the page remains
complete in its HTML final state.

`useMotionEffect(setup, deps, scope)` wraps setup in a GSAP context and
`matchMedia('(prefers-reduced-motion: no-preference)')`, and reverts it on
cleanup or when motion is paused.

### 9.2 Motion inventory

The source comments reference the blueprint’s M-numbers. This table lists the
effects that are actually implemented.

| Ref | Effect | Where | Behaviour |
| --- | --- | --- | --- |
| M1 | Entry sequence | Home, first visit per session | Frame draws, counter runs, panels split |
| M2 | Masked line reveal | Every display heading | Lines rise from a mask; final state in HTML |
| M2 | Hero handoff | Home hero | Supporting copy and meta arrive after the entry sequence releases the page |
| M2 | Colour flip | Home hero, Team opening | Duplicate headline in paper, clipped to the photograph |
| M3 | Bracket nav | Masthead | Brackets slide in from 8px outside on hover/focus |
| M4 | Frame strip | Home memory | Centred frame full size; others scale .94 and fade to .6 |
| M5 | Frame-open lightbox | Home roll, Event archive | Flip from clicked image geometry to viewport and back |
| M6 | Theme-aware header | All routes | Chrome follows the section under the masthead and compacts on scroll |
| M6 | Closing clip reveal | Home closing | Forest block top edge rises with a scrubbed `clip-path` |
| M7 | Chapter index | Event programme | Active item solid; 4px marker slides to it |
| M8 | Hand notes | Six locations | Arrow/underline draws by stroke dash offset; text fades in |
| M10 | Frame hover/focus | All photo frames | Image scales inside its mask; caption always visible |
| M11 | Contact sheet | Event archive | Clip-path reveal in reading order, staggered, once |
| M13 | FAQ accordion | Register | Height animates via `grid-template-rows`; one open at a time |
| M14 | Frame wireframe | Entry, menu | Stroke-by-stroke draw with 0.1s stagger |
| M15 | Entry counter | Entry | `000 → 100` over 0.6s, then auto-exit |
| M17 | Accent blocks | About purpose, closings | Green block slides in 24px, delayed 0.2s |
| M18 | Chapter number fill | Event programme | Outlined number fills from the bottom on entry |
| M19 | Menu overlay | Mobile menu | Panel wipes down; links rise out of masks; wireframe draws |
| M20 | Page wipe | Route changes | Green panel wipes across, navigation occurs at the midpoint |

### 9.3 Entry sequence timeline

```
First visit + motion enabled + hero photo not instantly cached
│
├─ 0.0s   Forest overlay, Stage A: wireframe draws            (1.4s)
├─ 0.8s   "LeaCon 2.0" label fades in
├─ 1.4s   Counter + ENTER button appear; counter 000 → 100    (0.6s)
├─ 4.0s   Automatic exit begins
├─ 5.0s   Forced exit if still running
│
└─ Exit
   ├─ Hero photograph fills the frame                        (0.7s)
   ├─ Stage content hides
   └─ Forest panels split vertically                          (0.6s)
      └─ markEntered() → Home hero plays its reveal
```

Escape, the visible Skip link, or the Enter button all leave immediately.
Focus is moved to the main landmark on skip. The sequence never traps focus:
Tab is cycled only among its own visible controls.

It is skipped entirely when:

- the visitor has already seen it in this session (`sessionStorage`),
- motion is paused or reduced,
- the hero photograph is ready within 400ms (the page goes straight in).

### 9.4 Page transition

`PageWipe` listens for internal same-tab link clicks. It ignores external
links, modified clicks, downloads, `target` links, hash anchors on the current
page and links to the page already open.

- Forward (deeper or equal depth): panel enters from the left, exits right.
- Backward: panel enters from the right, exits left.
- Each half is 0.15s; navigation happens at the midpoint.
- Reduced/paused motion: a 240ms crossfade.

### 9.5 Motion rules

- Nothing important is hover-only or drag-only.
- No custom cursor, no “CLICK” prompt, no audio, no camera imagery.
- Every animated element’s final state exists in the HTML.
- Pausing motion or killing JavaScript leaves a complete page.
- The entry sequence runs once per session and is always skippable.
- Photographs and captions remain readable without animation.

---

## 10. Content and data model

### 10.1 Source of truth

| File | Holds | Current state |
| --- | --- | --- |
| `src/config/site.ts` | Edition, tagline, description, registration URL, contact email, social links, asset map, navigation | Registration/contact `null`, social `[]`, all photos `null` |
| `src/data/programme.ts` | Four programme blocks and recognition | Populated; all images `null`; recognition marked proposed |
| `src/data/team.ts` | Confirmed roster | Empty |
| `src/data/partners.ts` | Confirmed partners and logos | Empty |
| `src/data/gallery.ts` | LeaCon 1.0 photographs | Empty |
| `src/data/notes.ts` | Six handwritten notes | Populated |
| `src/data/faq.ts` | Register questions built from current config | Five honest status answers |
| `src/data/strings.ts` | Pending-state copy | Populated |

### 10.2 The null rule

A value of `null` means **not confirmed**. It is not a placeholder to be
guessed.

- `registrationUrl: null` → RegisterCta shows “Registration details coming soon.”
- `contactEmail: null` → contact blocks state that details are pending; copy-email renders nothing.
- `social: []` → the footer Follow column does not render.
- `team: []` → the Team page shows its empty state.
- `partners: []` → partner sections do not render.
- `gallery: []` → Home memory and Event archive do not render.
- `assets.*.src: null` → the media slot or whole section does not render.

A guessed date, venue, fee, deadline, speaker, partner or email is a bug, not
a placeholder.

### 10.3 Photo gating

Every photograph is optional and driven by data:

| Photograph | Data location | Behaviour when absent |
| --- | --- | --- |
| Home hero | `assets.hero` | No hero media slot; no colour-flip layer |
| About feature | `assets.feature` | Opening renders text only |
| About moment | `assets.moment` | Story margin renders the note only |
| Team group | `assets.collective` | Opening renders headline only |
| Team portraits | `team[].portrait` | Profile keeps its ratio and states “Photograph to be supplied” |
| Gallery | `gallery.ts` | Home memory and Event archive hide entirely |
| Programme images | `programme[].image` | Block renders without media |
| Partner logos | `partners[].logo` | Name renders instead of a logo |

Ratios are reserved in CSS, so layout does not move when an image arrives.

### 10.4 Hand note budget

Exactly six notes exist, and each is at least two screens from the next:

| Key | Text | Where |
| --- | --- | --- |
| `hero` | “be in the room.” | Home hero (only with a hero photo) |
| `archive` | “this is where it started.” | Home memory (only with gallery) |
| `team` | “meet the people.” | Team roster path |
| `eventInfo` | “nothing is guessed here.” | Event opening |
| `registerCta` | “one link, that is all.” | Register details rail |
| `journey` | “the same room, twice.” | About journey |

A note never carries information the reader needs.

### 10.5 Recognition state

`recognition.proposed` is `true`. While true, the block is labelled
“Proposed recognition” and publishes no points, weights, leaderboard or
prizes. Categories and judging criteria are explicitly pending.

---

## 11. Accessibility

| Area | Implementation |
| --- | --- |
| Landmarks | One `header`, one `main#main`, one `footer`, labelled `nav` regions |
| Skip link | First focusable element; jumps to `#main` |
| Route changes | Focus moves to `#main` (or the hash target); scroll resets instantly |
| Headings | One `h1` per route; section headings follow in order; some visual headings are `sr-only` where the design uses a statement instead |
| Focus | Global `:focus-visible` 3px outline; paper outline on forest |
| Menu | Native `<dialog>` focus trap, Escape, focus returned to the trigger |
| Lightbox | Native `<dialog>` focus trap, Escape, focus returns to the opening image |
| Frame strip | Focusable region, arrow-key navigation, visible buttons, native scrolling |
| Accordion | `aria-expanded`, `aria-controls`, region panel, one open at a time |
| Clock / copy | `role="status"` live region announces “Email address copied” |
| Images | Descriptive alt text; decorative SVG and duplicate flip copy are `aria-hidden` |
| Controls | Visible text plus `sr-only` labels for bracketed controls; 44px minimum targets |
| Motion | OS reduced-motion and visible pause control; persisted choice |
| Contrast | AA throughout; green-on-forest replaced by paper where literal green failed |
| Touch | No hover-only information; team bios become static on touch/small screens |

The site is designed to remain complete and readable with JavaScript motion
disabled, with a keyboard only, and with a screen reader.

---

## 12. Performance and SEO

### Performance choices

- Static SPA with no backend calls.
- Self-hosted fonts; no third-party font or analytics request.
- Hero image uses `fetchPriority="high"`; all other images use `loading="lazy"` and `decoding="async"`.
- Every image reserves width/height or aspect ratio to avoid layout shift.
- CSS is hand-written and minified at build; no runtime CSS framework.
- Build target is ES2020 with source maps disabled.
- ScrollTrigger is refreshed after route paint, not on every scroll.
- The entry sequence cannot block the page: automatic exit at 4s, forced at 5s, and skip at any time.
- `prefers-reduced-motion` prevents all GSAP setup, not just shortens it.

### SEO

| Item | Implementation |
| --- | --- |
| Title / description | `usePageMeta` per route |
| Document shell | `index.html` has baseline title, description, theme colour and colour scheme |
| Open Graph | `og:type`, `og:site_name`, `og:title`, `og:description`, `og:locale` |
| Twitter | `summary` card with title and description |
| OG image | Intentionally absent until `public/images/brand/og.jpg` is supplied |
| Crawling | `public/robots.txt` allows all; no private routes exist |
| Clean URLs | SPA fallback required — see deployment |

---

## 13. Assets and fonts

### Image folders

| Folder | Used by | Expected content |
| --- | --- | --- |
| `public/images/brand/` | `assets` in `site.ts`, `index.html` | `hero.jpg`, `feature.jpg`, `moment.jpg`, `og.jpg`, favicon variants |
| `public/images/leacon-1/` | `gallery.ts` | Real LeaCon 1.0 photographs, mixed orientation |
| `public/images/team/` | `team.ts`, `assets.collective` | Portraits at 800×1000+, `group.jpg` |
| `public/images/partners/` | `partners.ts` | Approved SVG or transparent PNG logos |

Rules:

- Real, supplied, approved images only. No stock, no generated event photos.
- Reference with root-absolute paths, e.g. `/images/team/aya.jpg`.
- Mixed orientations are wanted in the archive.
- A placeholder gallery entry would make the frame counter lie, so the array
  stays empty until real files exist.

### Fonts

| Face | Role | Status |
| --- | --- | --- |
| Raleway 500/600/700/800 | Body and UI | Installed via `@fontsource` |
| Archivo Variable | Interim display fallback | Installed via `@fontsource-variable` |
| Lemon Milk | Licensed display face | Not in repository; optional |
| AndYou | Licensed handwritten face | Not in repository; optional |

To enable the licensed faces:

1. Create `public/fonts/lemon-milk/` and `public/fonts/andyou/`.
2. Add the `.woff2` files.
3. Uncomment `import './styles/licensed-fonts.css'` in `src/main.tsx`.
4. Re-check the footer wordmark cut (`.site-footer__mark` in `chrome.css`) —
   its `clip-path` is tuned to 18% of the line box for the fallback baseline.
   Verify with `scripts/mark_probe.py` against the real font.

---

## 14. Build, QA and deployment

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Vite; uses the first free port, not necessarily 5173 |
| `npm run build` | Type-check with `tsc -b`, then build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | TypeScript only, no emit, both tsconfigs |

### QA scripts

All are Playwright-based and expect a running server. They default to
`http://localhost:5176` and accept `LEACON_BASE`.

| Script | Checks |
| --- | --- |
| `python scripts/capture_all.py` | Every route × 390/768/1440: full-page screenshots, horizontal overflow, console errors, one entry-sequence capture |
| `python scripts/entry_shot.py` | Entry sequence mid-run on a first visit with motion allowed |
| `python scripts/qa_check.py` | Every route × five viewports: overflow, console errors, heading structure, screenshots |
| `python scripts/a11y_check.py` | Tab order, skip link, menu open/Escape/focus return, reduced motion |
| `python scripts/focus_probe.py` | Focus visibility, SPA route-change focus, deep-link hashes |
| `python scripts/shot.py <route> [w] [h] [name] [view]` | One review screenshot |
| `python scripts/shoot_sections.py` | Section-level screenshots |
| `python scripts/menu_shot.py` | Mobile menu overlay |
| `python scripts/mark_probe.py` | Footer wordmark cut with the real display font |

Outputs go to `qa/` and `qa/report.json`.

### Deployment

The site is static-host friendly. It requires an SPA fallback so clean URLs
resolve to `index.html`:

- Netlify / Cloudflare Pages: `public/_redirects` already contains
  `/* /index.html 200`.
- Vercel: add a rewrite of all paths to `/index.html`.
- Any other host: configure its 404 fallback to `index.html`.

No environment variables, server runtime or database are required.

---

## 15. How to publish new content

| Task | Do this |
| --- | --- |
| Add the hero photograph | Put the file in `public/images/brand/`, set `assets.hero.src` |
| Add About photography | Set `assets.feature.src` / `assets.moment.src` |
| Add the Team group photo | Set `assets.collective.src` |
| Publish the roster | Fill `src/data/team.ts`; set `leadership: true` for the two lead portraits; add approved portraits |
| Add partners | Fill `src/data/partners.ts` with approved names/logos/URLs |
| Publish the LeaCon 1.0 archive | Fill `src/data/gallery.ts` with real files and true dimensions |
| Add programme photography | Set `programme[].image.src` and keep the ratio |
| Publish registration | Set `siteConfig.registrationUrl`; CTAs become external links |
| Publish contact | Set `siteConfig.contactEmail`; copy-email, footer and FAQ update |
| Add social profiles | Fill `siteConfig.social` with verified URLs |
| Add a programme block | Edit `programme.ts`; keep `index`, `nav` and `title` in step with the chapter index |
| Change the theme slogan | Do not invent one; update `site.tagline` only with an approved line |

### Non-negotiable content rules

1. Leave unconfirmed values `null`.
2. Never add a guessed date, venue, time, price, deadline, speaker, partner,
   testimonial or theme slogan.
3. Never add a person, role, bio or portrait without organiser approval.
4. Never add a gallery placeholder — the counter must stay true.
5. Keep the six-note handwritten budget.
6. Keep the three-surface palette, zero radius, 2px borders and no shadows.
7. Keep every animation's final state in the HTML.
8. Keep the visible motion pause and OS reduced-motion support working.

---

## 16. Current implementation state

The build is complete as a design system and page structure, with content
gaps intentionally represented as pending states:

| Item | State |
| --- | --- |
| Five routes + 404 | Complete |
| Global header, menu, footer, page wipe | Complete |
| Entry sequence | Complete |
| Home, About, Team, Event, Register, 404 layouts | Complete |
| Design tokens and responsive rules | Complete |
| Motion system and both switches | Complete |
| Accessibility structure | Complete |
| Team roster | Empty — Team page shows its honest empty state |
| Partners | Empty — partner sections hidden |
| LeaCon 1.0 gallery | Empty — memory and archive hidden |
| All photography | `null` — photo-dependent media hidden |
| Registration URL | `null` — CTAs show the pending state |
| Contact email / socials | `null` / `[]` — contact and social blocks hidden |
| Licensed display and hand fonts | Not installed — documented fallbacks in use |

This is the intended “honest build” state: every section that can stand on
confirmed content does, and every section that cannot waits for real material
instead of inventing it.
