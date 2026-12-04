# Portfolio Handover — 2026-12-04

Owner: Muskan Dawar. Next.js 15 portfolio (`Resume-Template`). Home page is `app/page.tsx`; all copy lives in `lib/portfolio-content.ts`.

## Branch state

| Branch | State |
|---|---|
| `master` | Pushed to GitHub at `d045322`. Has all **content** updates. Pushing `master` may trigger a deploy. |
| `design-dark` | Branched from `master`. Has all **design** work, **uncommitted** (9 modified files plus untracked `components/custom/mosaic-portrait.tsx` and `public/portrait.jpg`). |
| `content-update` (remote) | Same commit as an older `master`; can be deleted. |
| `git stash@{0}` | Old "design-v2" work (Marcus/Bennet template, resume PDF, zip, `docs/`). Kept, not needed. |

Dev server: `npm run dev` → http://localhost:3000. Theme is stored in localStorage key `portfolio-theme-v2` (default dark).

## Done — content (on `master`)

- Experience: Zensar Technologies, Senior Software Engineer, Nov 2026 – Present (client name removed — must not be shown). Anervea Data Labs, Jul 2025 – Nov 2026. United We Care.
- Projects in 3 groups via a `group` field: Independent (Clinical Trial Matching Agent, BudgetApp, Talk to Docx), Anervea (AlfaTRx, SETHI, Tattvan), United We Care (UWC App with Stella AI Chatbot, Programs Web App, Community PWA).
- Skills: 5 groups from the resume, plus Storybook, micro-frontends, ARC UI and Open UI.
- Hero summary from the resume, 3+ years stat, hero titles start with "Senior Software Engineer".

## Done — design (on `design-dark`, uncommitted)

Inspired by a motionsites.ai template (dark, silver-gradient headings, pill buttons, stacked cards).

- **Theme** (`app/globals.css`, `app/layout.tsx`): dark default (black, cyan accent `#3ddcf2`, cyan→green pill). Light option (off-white `#f6f5f2`, teal accent `#0e7490`). Gradient headings in both. System theme disabled. Toggle moved next to MENU, top-right.
- **Hero**: pixelated portrait of Muskan on the right (`components/custom/mosaic-portrait.tsx`, photo at `public/portrait.jpg`). 128 colour dots across, local-contrast sharpening. Tiles fly in, lean from the cursor and scatter on scroll. Faint behind the text on narrow screens.
- **Alignment**: hero container is 1220px, the same as other sections.
- **Projects** (`portfolio-projects-grid.tsx`): stacked sticky numbered cards per group; "Live project" pill when there is a link.
- **Experience** (`experience-timeline.tsx`): entries reveal one by one with a slow eased auto-scroll (1.4s fade, 1.6s scroll).
- **Loader** (`page-loader.tsx`): back to the original 1.2s linear count (slow 3.6s version removed).
- **Skills** (`portfolio-toolkit-grid.tsx`): numbered full-width rows.
- **Education**: own section 05; Contact is 06, with icons in one row on the right and new copy.

## Fixed — portrait sometimes not drawn (2026-12-04)

Cause: dev-only feedback loop. Playwright MCP writes console logs into `.playwright-mcp/`; the Next dev watcher saw each write, recompiled (115 times in 8s), and each hot reload killed the portrait effect mid-setup. Fix: `next.config.ts` ignores `.playwright-mcp/` in dev, and the folder is in `.gitignore`. Real visitors were never affected. The canvas also redraws on its own size changes (ResizeObserver) now.

Portrait now: photo colours (not greyscale), 128 columns, round dots; separate tone curves for dark and light themes.

## Other open items

- Anervea **experience bullets** are old; rewrite from the SETHI/AlfaTRx/Tattvan resume bullets.
- `formatStat` (`lib/portfolio-motion.ts`) shows "3.0+"; should show "3+".
- BudgetApp stack differs between portfolio (Supabase/Groq) and LinkedIn (MongoDB/Gemini Live). Ask which is right.
- Menu has no links for Experience, Skills or Education.
- Check the rest of the page in light theme (only the hero was checked).
- Rename `mosaic-portrait.tsx` if desired; delete the remote `content-update` branch.

## How to ship design

1. Fix the portrait bug.
2. Commit on `design-dark`, including `public/portrait.jpg` and `mosaic-portrait.tsx`.
3. Merge into `master` and push only after the owner says so (it may deploy).
