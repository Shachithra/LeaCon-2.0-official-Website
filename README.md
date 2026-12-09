# LeaCon 2.0 — official website

The LeaCon II event site implements the FRAMES / IN MOTION v4.1 design in React, TypeScript, Vite, React Router and GSAP. The home page pairs an edition print with a three-act purpose sequence and a four-chapter programme reel.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server. It takes the first free port and prints it (5173 is not guaranteed). |
| `npm run build` | Type-checks, then builds into `dist/`. |
| `npm run preview` | Serves the built `dist/`. |
| `npm run typecheck` | TypeScript only, no emit (both tsconfigs). |

QA scripts are Playwright-based and expect a running server. They default to
`http://localhost:5176` and can be pointed elsewhere with the `LEACON_BASE`
environment variable.

| Script | What it checks |
| --- | --- |
| `python scripts/capture_all.py` | Every route × 390 / 768 / 1440: full-page screenshots into `qa/v2/`, horizontal overflow, console errors. Plus one entry-sequence capture. |
| `python scripts/entry_shot.py` | The entry sequence mid-run (first visit, motion allowed). |
| `python scripts/qa_check.py` | Every route × five viewports: horizontal overflow, console errors, heading structure, screenshots. |
| `python scripts/a11y_check.py` | Tab order, skip link, menu open/Escape/focus return, reduced motion. |
| `python scripts/focus_probe.py` | Focus visibility, SPA route-change focus, deep-link hashes. |
| `python scripts/shot.py <route> [w] [h] [name] [view]` | One screenshot for review (`view` = viewport only). |
| `python scripts/shoot_sections.py` | Section-level screenshots. |

All screenshots and `qa/report.json` are written to `qa/`.

## Routes

`/` `/about` `/team` `/event` `/register` (plus a 404). Five pages, one
masthead, one footer, one type scale, one spacing scale. There is no shop
route, no shop link in the navigation or footer, and no merchandise data —
the shop was removed on purpose.

## Where facts live

Nothing about the event is written inside a component. Every fact is either
confirmed content or an explicit placeholder.

| File | Holds |
| --- | --- |
| `src/config/site.ts` | Edition tag, neutral tagline, registration URL, contact address, social links, and the `assets` photography map. |
| `src/data/programme.ts` | The four programme blocks and the recognition rows. |
| `src/data/team.ts` | Confirmed names, roles, bios and portraits. Empty until the organiser approves the roster. |
| `src/data/partners.ts` | Confirmed partners and approved logos. Empty until confirmed. |
| `src/data/gallery.ts` | LeaCon 1.0 photographs (Home roll, Event contact sheet). Empty until supplied. |
| `src/data/notes.ts` | The handwritten margin notes. |
| `src/data/faq.ts` | Verified questions and answers. |
| `src/data/strings.ts` | The pending-state lines. |

**Rules the build enforces:** leave a value `null` and the page hides the
field or states that it is pending. Do not add a date, venue, time, price,
deadline, speaker, partner, testimonial or theme slogan that has not been
published by the organisers. A value that is guessed is a bug, not a
placeholder.

**Photo-dependent sections hide themselves.** With no photograph supplied,
the hero photo, the LeaCon 1.0 roll and contact sheet, the Team group photo
and portraits, and the partner row do not render a plate or a broken slot —
they do not render at all. Each switches on automatically the moment its
data file carries a `src`.

## Photography

Put approved images in `public/images/` (see `public/images/README.md`).
Every image frame is sized by the data file, so layout does not move when a
photograph arrives.

- Gallery photography: `src/data/gallery.ts`
- Team portraits and group photo: `src/data/team.ts` + `assets.collective`
- Everything else (hero, feature, moment): the `assets` map in
  `src/config/site.ts`

## Appearance and motion

Light and dark modes follow the device default until the visitor chooses a preference. The footer and mobile menu also offer System. The display stack uses self-hosted Archivo Variable as the fallback for Lemon Milk. Body copy requests Lato with an Arial fallback, and notes request Zeyada with a system script fallback. The white wordmark is an optimized export of the supplied transparent logo.

The two desktop scroll scenes use native scrolling on sufficiently tall, pointer-equipped screens. The programme also supports touch scrolling, chapter buttons, arrow keys, Home and End. Reduced motion and the persisted pause setting switch to an unpinned layout. The intro is session-scoped and skippable. Routes and hash links work with motion paused.

## Deployment

Static-host friendly: clean URLs need an SPA fallback (Netlify `_redirects`,
Vercel rewrites, or any host's 404 fallback to `index.html`).
