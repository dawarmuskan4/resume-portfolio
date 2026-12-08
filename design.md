# Design Notes — eszterbial.com

Portfolio site for Eszter Bial, a UX/UI & brand designer based in Budapest. Featured on Awwwards. Bold, editorial, playful-but-confident tone — reads like a print poster translated to a scroll-driven web experience.

## Overall Character

- **Vibe:** confident, punchy, minimal-but-loud. Oversized condensed display type paired with a delicate italic serif accent word creates a "fashion poster meets brutalist grid" feel.
- **Interaction-first:** the site is built as a scroll-triggered narrative (Lenis smooth-scroll + pinned/animated sections), not a static page. Every scroll reveals type animations, a custom cursor, and playful micro-interactions (an emoji-like cursor face, a rotating "view live site" badge, an animated door-close "dramatic exit" easter egg with a countdown timer).
- **Loader:** every page opens with a full-screen percentage counter (0% → 100%) on a dark background before the real page reveals — a deliberate "loading the experience" ritual rather than a generic spinner.

## Color Palette

| Role | Light mode | Dark mode |
|---|---|---|
| Background | `#E6E1DD` (warm off-white / greige) | `#1A1A1A` (near-black) |
| Primary text | `#1A1A1A` (near-black) | `#E6E1DD` (warm off-white) |
| Surface / card | `#FFFFFF` (pure white) | inverts accordingly |
| Link / accent | `#0000EE` (classic saturated "hyperlink" blue) | same |
| Decorative line art | Muted taupe/beige (~`#C9C0B8`), used for the oversized outline smiley behind the hero headline | — |
| Cursor accent | Soft lavender/purple circle (custom cursor face) | — |

Light and dark mode are a literal background/text color **swap** — no separate dark palette was designed, it's the same two tones inverted. A sun/moon toggle sits fixed in the bottom-left corner on every page.

## Typography

Three-typeface system, deliberately mismatched for contrast:

1. **MangoGrotesque (800 / extra-bold)** — the hero/display face. Ultra-condensed, tall, heavy grotesque sans used for big headline moments ("UX/UI … DESIGNER", "FEATURED PROJECTS", nav links in the menu, the loader's percentage counter). This is the loudest, most branded element on the site.
2. **Playfair Display (serif, regular, italic)** — used as a lowercase italic accent word dropped into headlines (e.g. the word "brand" inside "UX/UI *brand* DESIGNER", "branding and web" above "FEATURED PROJECTS"). Provides an elegant, editorial counterpoint to the heavy grotesque — a classic "big sans + delicate italic serif" pairing.
3. **Geist (sans-serif)** — body copy, small labels, nav/menu items, section eyebrows (e.g. "SERVICES I CAN HELP YOU WITH", "ABOUT ME"), all-caps and tracked out for small utility text.

Type is used at extreme size contrast: body/label text is small and tightly tracked, while hero statements fill the viewport edge-to-edge.

## Layout & Grid

- A visible **vertical column grid** (thin hairline dividers) runs behind the hero section, reinforcing the poster/print-layout feel even though content floats freely across it.
- Fixed persistent UI chrome across the whole site:
  - Top-left: small stacked "PORTFOLIO OF ESZTER BIAL" wordmark/logo (4-line stack).
  - Top-right: a black pill-shaped "MENU" button.
  - Right edge (mid-height): a vertical "Honors" tab with a stylized "W." Awwwards badge.
  - Bottom-left: light/dark theme toggle pill.
- Content is organized as full-viewport, scroll-snapped sections rather than continuous free scroll: hero → services → about statement → selected projects → contact/footer.
- Project cards on the work-list page are full-bleed image blocks with a bold black title bar beneath, plus a circular rotating badge ("VIEW LIVE SITE") in the corner — a spinning-text button motif reused across the site (also seen as "VIEW ALL PROJECTS" on the homepage).

## Navigation / Menu

- The MENU button opens a compact **white dropdown panel** anchored top-right (not a full-screen takeover), containing large MangoGrotesque nav links stacked right-aligned (Home / About / Work / Contact) and social links (LinkedIn, Behance, Instagram) below a divider line.
- A small line-art icon (crossed lines + smiley) sits in the corner of the menu panel — consistent with the playful iconography used elsewhere.

## Motion & Micro-interactions

- **Smooth scrolling** via Lenis, with scroll-triggered text reveals (lines/words animate in as they enter view).
- **Custom cursor**: replaced by a small circular character (purple/lavender, smiley-style) that reacts on click; also swaps to a "view work" cursor state and a "flower-hug" cursor state contextually over interactive elements.
- **Rotating circular badges** ("VIEW LIVE SITE", "VIEW ALL PROJECTS", the Awwwards "W." honor mark) use continuously spinning circular text — a recurring signature motif.
- **"Dramatic exit" easter egg**: a footer element with a live countdown timer and door-closing SVG icons (black/beige variants), a playful, self-aware nod to leaving the site.
- Page-load percentage counter (MangoGrotesque, bold, bottom-right) plays on every navigation before content is revealed.

## Imagery

- Project thumbnails are full-color photography (event/festival photography for cultural clients) treated as full-bleed hero images within cards — no heavy filters, kept naturalistic and vibrant against the neutral UI palette.
- Decorative line-art (oversized outline smiley) is used sparingly as a background graphic rather than photography, keeping the hero focused on typography.

## Voice / Content Style

- Copy is short, punchy, lower-effort-feeling in the best way ("HEY. I'M ESZTER... NO CAT YET.") — casual, funny, first-person, undercuts the boldness of the type with informal warmth.
- Section labels are terse all-caps eyebrows ("ABOUT ME", "SERVICES I CAN HELP YOU WITH").
- CTAs repeat as looping/rotating text rather than static buttons ("VIEW ALL PROJECTS • VIEW ALL PROJECTS •").

## Tech signals observed

- Smooth-scroll: **Lenis** (`<html class="lenis">`).
- Custom display font: **MangoGrotesque** (self-hosted/custom, not a common Google Font).
- Serif accent: **Playfair Display**.
- Body/UI font: **Geist**.
- Built as a mostly static, animation-heavy marketing/portfolio site (per its own copy: "DEVELOP AND DEPLOY STATIC WEBSITES" is listed as one of Eszter's own services).

---

# Current design direction (Dec 2026, branch `design-dark`)

The eszterbial notes above were the previous reference. The current direction is based on a motionsites.ai portfolio template:

- **Dark default:** pure black background, near-white text, silver gradient on h1/h2, cyan accent `#3ddcf2`, cyan→green gradient pill buttons with dark text.
- **Light option:** off-white `#f6f5f2`, ink gradient headings, teal accent `#0e7490`, teal gradient pills.
- **Hero:** pixelated canvas portrait of the owner (`components/custom/mosaic-portrait.tsx`), tiles fly in and react to cursor and scroll. Rejected alternatives: line-art edge drawing, photo cut-out with glowing outline, tile outlines.
- **Projects:** stacked sticky outline cards with big numbers, grouped Independent / Anervea / United We Care.
- **Skills:** numbered full-width rows. **Education:** its own large outline card.
- **Motion:** slow and smooth is preferred (3.6s loader, slow experience reveal).

Tokens live in `app/globals.css` under `#top` and `.dark #top`. See `HANDOVER.md` for status and open items.
