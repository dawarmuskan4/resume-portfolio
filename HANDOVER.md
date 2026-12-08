# Portfolio Handover — 2026-12-08

Owner: Muskan Dawar. Next.js 15 + React 19 + Tailwind v4 portfolio. Home page: `app/page.tsx`. All copy: `lib/portfolio-content.ts`. Styles/tokens: `app/globals.css`.

Dev server: `npm run dev` → http://localhost:3000. Theme stored in localStorage `portfolio-theme-v2` (default dark).

## Branches

| Branch | State |
|---|---|
| `animated-avatar` | **Current. Everything committed.** Not pushed. |
| `design-dark` | Pushed (`af47c42`). Older colour-dot pixel-portrait design, kept as fallback. |
| `master` | Pushed (`d045322`). Content only. **Pushing master may deploy — ask first.** |
| `content-update` (remote), `stash@{0}` | Old, not needed. |

## Page today (`animated-avatar`)

All sections share one column: `mx-auto max-w-[1220px] px-6 md:px-12`. Cards use `.felt-card` (28px radius, `--portfolio-shadow`).

- **Hero:** cyan card (`#00a5c4`) in the content column, max ~660px tall. Pill "Senior Software Engineer in Pune, India", name, greeting, "See my work" button, text links (Experience, Resume PDF, email). Avatar right (top on mobile).
- **Avatar** (`components/custom/avatar-figure.tsx`, `public/avatar.jpg` 1024×1280, ~335KB): AI-generated 3D render. Head turns and eyes follow the cursor, body breathes, **no blinking**. Eye positions live in `EYES` — re-measure if the image changes. Side fades come from mask-image on the `AvatarFigure` className in `page.tsx`.
- **About:** lead line + two paragraphs; stats card (3+ years, 3,000+ users, ~80% fewer re-renders).
- **Experience** (`experience-timeline.tsx`): static single column, dates rail with line + dots. No animation (owner found it hindering).
- **Projects** (`portfolio-projects-grid.tsx`): **photo-stack carousel.** Active card in front; others peek left/right, tilted, blurred. Loops forever. Autoplays every 5s (`AUTO_MS`); pauses on hover, focus, drag, off-screen (IntersectionObserver), reduced motion. Navigate by dragging/swiping the card, trackpad horizontal swipe, clicking a peeking card, arrows, dots (active dot fills as a timer). Card = "photograph": cyan print with name/subtitle/company/stat, caption with description, tags, live link. Non-active card contents are `inert` (on an inner div, so the card itself still takes clicks).
- **Projects list:** 6 — Clinical Trial Agent, BudgetApp, AlfaTRx, SETHI, UWC App, UWC Community. Removed on owner's OK: Talk to Docx, Tattvan, UWC Programs. Optional `stat` field per project drives the badge.
- **Skills** (`portfolio-toolkit-grid.tsx`): one endless line of small pills inside a felt card; each group led by its name in muted text; duplicates skipped; hover pauses; reduced motion → static, scrollable.
- **Education:** felt card. **Contact:** cyan card in the content column with avatar, email/LinkedIn/GitHub/call pills.
- **Loader:** original 1.2s count.

## Owner preferences

- **Rejected:** speech-bubble intros, skill cards, multi-row big-type skills marquee, loose (uncontained) skills line, project tabs/cards grid, project index list with hover sweep, cartoon avatar, photoreal stranger headshot, scroll-hijacking reveal/auto-scroll, slow 3.6s loader, pink/purple, line-art portrait, glowing cut-out photo, tile outlines, full-bleed hero/contact wider than the content column.
- **Likes:** cyan brand, cursor-following avatar eyes, things that move on their own but stay out of the way (marquee, autoplay carousel), photo-stack carousel driven by the card itself.
- Project screenshots: skipped for now.

## Avatar notes

Figma `generate_image` is text-only: every avatar is an invented face matched by description. For a real likeness, the owner must link Figma Weave (`https://app.weavy.ai/connect/figma?fuid=870906020200227458`), then use image-to-image with `public/portrait.jpg`. Weave costs credits: quote and get approval. The long hair reaches the image edges, so it blurs slightly into the cyan; a render with more background around the hair would fix it.

## Next steps

1. **Menu links:** menu has Home/About/Work/Contact only; add Experience, Skills, Education (`components/custom/portfolio-menu.tsx`). Menu overlay is still the older style.
2. **Contact avatar:** second pose instead of reusing the hero image.
3. **Image weight:** `avatar.jpg` loads twice; consider WebP / `next/image`.
4. **Mobile pass** on About, Education, Contact.
5. **Content:** Anervea experience bullets are old; BudgetApp stack differs from LinkedIn (Supabase/Groq vs MongoDB/Gemini Live) — ask; confirm About copy and project stat labels (written by Claude).
6. Optional: drop the loader.
7. **Ship:** owner decides on merging `animated-avatar` → `master` (may deploy).

## Testing gotchas

- Playwright MCP writes into `.playwright-mcp/`; it is ignored by the dev watcher (`next.config.ts`) and git. Without that, dev recompiles in a loop.
- After an edit the first load may be a hot reload; reload before judging, and don't run timing tests (autoplay) across an edit.
- Screenshot a section: `scrollTo` its `#id` offset, wait ~1s. Check carousel state via the slide whose inner div is not `[inert]`.

## Rules

- Never show the Zensar client name.
- Ask before pushing `master`. Commit only when asked.
