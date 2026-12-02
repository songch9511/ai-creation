---
name: Taskforce Website
description: Slite's cream-and-sand layout carried with Taskforce's ink capsules, one off-blue, and a yellow highlighter that ties a source line to its task.
colors:
  ink: "#1d1d1f"
  ink-hover: "#000000"
  warm-gray: "#67625b"
  canvas-cream: "#fcf9f4"
  sand: "#f5ede2"
  paper-white: "#ffffff"
  off-blue: "#4a6fa5"
  selected-row: "#edf1f7"
  marker-yellow: "#fbe49a"
  loop-tan: "#d4bb98"
  grid-line: "rgba(60, 44, 24, 0.1)"
  warm-hairline: "rgba(60, 44, 24, 0.12)"
  app-gray: "#636366"
  app-surface: "#f5f5f7"
  app-hairline: "#e0e0e0"
  overdue-red: "#d70015"
typography:
  display:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "68px"
    fontWeight: 500
    lineHeight: "76px"
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: "64px"
    letterSpacing: "-0.026em"
  title:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: "52px"
    letterSpacing: "-0.022em"
  card-title:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "26px"
    fontWeight: 500
    lineHeight: "32px"
    letterSpacing: "-0.016em"
  lead:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "30px"
    letterSpacing: "-0.008em"
  body:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "26px"
    letterSpacing: "-0.01em"
  button:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: "22px"
    letterSpacing: "0"
  button-small:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0"
  nav:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "-0.005em"
  caption:
    fontFamily: "IBM Plex Sans KR, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "0"
  app-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "-0.374px"
  app-body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "-0.24px"
  app-meta:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "-0.08px"
rounded:
  marker: "3px"
  chip: "5px"
  row: "10px"
  bubble: "12px"
  window: "14px"
  tile: "16px"
  surface: "18px"
  card: "20px"
  panel: "24px"
  capsule: "999px"
spacing:
  gutter: "20px"
  card-gap: "24px"
  section: "120px"
  section-compact: "72px"
  nav-height: "64px"
  content: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    typography: "{typography.button}"
    rounded: "{rounded.capsule}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-small:
    typography: "{typography.button-small}"
    padding: "8px 18px"
  button-soon:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.warm-gray}"
    typography: "{typography.button}"
    rounded: "{rounded.capsule}"
    padding: "14px 28px"
  pill-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.capsule}"
    padding: "7px 12px 7px 16px"
  pill-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
  site-header:
    backgroundColor: "{colors.canvas-cream}"
    height: "{spacing.nav-height}"
  claim-card:
    backgroundColor: "{colors.sand}"
    typography: "{typography.card-title}"
    rounded: "{rounded.card}"
    padding: "44px 32px 0"
  claim-visual:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.window}"
    padding: "20px 20px 28px"
  sources-panel:
    backgroundColor: "{colors.canvas-cream}"
    rounded: "{rounded.panel}"
    padding: "96px 32px"
  source-tile:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.tile}"
    size: "64px"
  source-bubble:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.bubble}"
    padding: "10px 14px"
  launcher:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.surface}"
    padding: "8px"
  launcher-row-selected:
    backgroundColor: "{colors.selected-row}"
    rounded: "{rounded.row}"
    padding: "0 12px"
  evidence-group:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.surface}"
    padding: "12px 16px"
  review-card:
    backgroundColor: "{colors.app-surface}"
    rounded: "{rounded.surface}"
    padding: "16px"
  marker:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.marker}"
---

# Design System: Taskforce Website

## Overview

**Creative North Star: "The Highlighted Line"**

The page shows one thing over and over: a line someone said, marked in yellow, and the task it became. Everything else stays out of that line's way. A warm cream canvas (`#fcf9f4`) carries sand cards, a grid-paper panel and plain ink type; the layout is slite.com's, pinned by the user, and the materials are Taskforce's: ink capsule buttons, IBM Plex Sans KR at medium weight, one off-blue, and the marker-yellow highlighter. The only hand-drawn gesture is a loop around one headline word.

The site has two typographic tracks. The page speaks in the Brand track (IBM Plex Sans KR). Inside pictures of the product (`.app-ui`, `.hero-demo`) the app speaks in its own track: SF Pro and the app's light tokens, replicated as they ship. The two never mix in one element.

Motion is CSS only, in the manner of apple.com: a load sequence in the hero, then scroll-tied movement per section. It is an enhancement. Where it is unsupported, or the visitor asks for reduced motion, every element is simply there.

**Key Characteristics:**
- Warm neutrals only on the page; the cool grays (`#636366`) live inside app replicas.
- One action: an ink capsule. Until the Mac beta release is confirmed, the status
  label ("Mac beta download preparing") is sand, not ink.
- Depth by tonal layering (cream, sand, white); shadows only on things that float over something else.
- The yellow highlighter is the page's only bright colour; off-blue appears in one place, as a faint wash.
- Headings weigh 500, not bold. Body is 17/26.
- No eyebrow labels above headings, no customer logos or testimonials without real evidence; pricing is governed by the approved offer below.

## Colors

A warm, low-chroma paper palette with ink for everything that acts, and one yellow that means "this line became that task".

### Primary
- **Ink** (`#1d1d1f`): Headings, body text, the capsule buttons, the logo, the source bubbles and the mark tile. Hover on a capsule goes to pure black (`#000000`).

### Secondary
- **Marker Yellow** (`#fbe49a`): The highlighter. It marks the promise line in the meeting note and the same quote inside the launcher and product parts; it is also the text-selection colour. Ink text on it is 13.4:1.
- **Loop Tan** (`#d4bb98`): The hand-drawn ellipse around the headline's last word. Decorative only.

### Tertiary
- **Off-Blue** (`#4a6fa5`): Lives only inside app replicas, as the app ships it: the launcher's selected row is its pale tint `#edf1f7` (the app's `bg/selected`), and the iPhone toolbar icons (+, account) use it at full strength (the app's AccentColor).

### Neutral
- **Cream Canvas** (`#fcf9f4`): Page background, nav (at 88% with blur), sources panel base.
- **Sand** (`#f5ede2`): The three claim cards, the Mac beta preparation label, legal table headers, quote blocks and inline code.
- **Paper White** (`#ffffff`): The note window, the panels inside claim cards, the launcher, evidence groups, source tiles, button text.
- **Warm Gray** (`#67625b`): Secondary text on the page: lead, requirement line, sources paragraph, footer, legal nav (5.75:1 on cream, 5.21:1 on sand).
- **Warm Hairline** (`rgba(60, 44, 24, 0.12)`): Dividers, panel border, footer rule, privacy column rules. **Grid Line** (`rgba(60, 44, 24, 0.1)`) draws the grid paper.
- **App track** (scoped to `.app-ui`, `.hero-demo`, `.mac-scene` and `.iphone`): **App Gray** (`#636366`) secondary text and check-circle border; **App Surface** (`#f5f5f7`) review card; **App Hairline** (`#e0e0e0`) borders and dividers; **Overdue Red** (`#d70015`) due text only. The moved-deadline chip uses old `#fde6e3` / `#b42318` (struck) and new `#e1f3e5` / `#17693a`.

### Named Rules
**The One Blue Rule.** Off-blue belongs to the app replicas: one selected row per launcher, the iPhone's toolbar tint. It never appears on page buttons, links, icons, the logo or the marker.

**The Marker Rule.** Marker yellow appears only where a source line is tied to its task, with the same highlight on both ends. It is not a general accent, badge or button colour.

**The Warm Page, Cool App Rule.** Page text and lines are warm (`#67625b`, brown-tinted hairlines). Cool grays (`#636366`, `#e0e0e0`) belong only to app replicas, because that is what the app ships.

## Typography

**Brand Font:** IBM Plex Sans KR 400 / 500 / 600 (self-hosted via `@fontsource`; falls back to system sans and Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic)
**App Font:** SF Pro through the system stack, inside the app replicas only (`.app-ui`, `.hero-demo`, `.mac-scene`, `.iphone`)
**Mono:** IBM Plex Mono 400 is loaded. Reserved for dates, numbers and shortcuts; the home page uses none of it.

**Character:** A plain, slightly wide Korean-capable grotesque set at medium weight, tightened as it grows. It reads calm and workmanlike, not editorial and not app-chrome.

### Hierarchy
- **Display** (500, 68px, 76px; 42/48 at ≤767px, tracking -0.028em): The hero headline only. Balanced wrapping.
- **Headline** (500, 56px, 64px; 38/44 at ≤767px): The closing call to action. On scroll it grows into place.
- **Title** (500, 44px, 52px; sources title 40/48; 32/38 at ≤767px): Section titles, centered, max 800px, balanced.
- **Card title** (500, 26px, 32px; 22/28 at ≤1099px, 23/29 at ≤767px): Claim card headings, centered.
- **Lead** (400, 20px, 30px, `#67625b`): The subhead under the headline, max 680px.
- **Body** (400, 17px, 26px, -0.01em): Paragraphs and privacy promises. Sources paragraph max 480px; legal text max 760px.
- **Button** (600, 17px, 22px; 15/20 for the small nav button): Capsule labels. Also the wordmark (18.67px, 600, -0.01em) and footer headings (14px, 600).
- **Nav / caption** (400, 15/20 and 13/18): Nav links, requirement line (14/18), footer copy and disclosure (13/18).
- **App track** (SF Pro 400): Task title 17/22 (-0.374px), quotes and launcher rows 15/20 (-0.24px), meta and due 13/18 (-0.08px), review title 17/22 at 600.

### Named Rules
**The Medium Display Rule.** Headings are weight 500 at every size; 600 is for buttons, the wordmark and small titles; body is 400. No 700 in the Brand track (the note-window title is SF Pro 700, a replica).

**The Keep-All Rule.** Korean text does not break inside words (`word-break: keep-all` under `:lang(ko)`); headings use `text-wrap: balance`.

**The Tightening Rule.** Negative tracking grows with size (-0.008em at 20px to -0.028em at 68px) and stops well above -0.04em.

## Layout

A centered column, max 1200px, with a 20px gutter. Sections are separated by space rather than rules: about 120px of vertical padding (about 72px at ≤767px). The nav is 64px (56px at ≤767px) and sticks to the top over the canvas.

- **Hero:** centered copy column (max 900px): headline, lead, then CTA and requirement logos in one row (stacked at ≤767px). Below it a scene up to 1080px wide: the note window at 78% width with the Mac launcher (460px, max 50%) absolutely placed over its lower right. At ≤767px the note goes full width and the launcher sits below it with a negative top margin.
- **How it works:** three sand cards in a 24px-gap grid (16px at ≤1099px, one column max 560px at ≤899px). Each card is a centered heading over a white app panel that bleeds off the card's bottom edge.
- **Mac and iPhone:** a section title over two sand cards (24px gap; one column max 560px at ≤899px). Each card is a centered heading over a 500px visual (460 at ≤1099px, 420 at ≤767px) whose device rises out of, and is clipped by, the card's bottom edge.
- **Sources:** one grid-paper panel (min-height 640px) with the mark, title and paragraph centered (max 480px) and three service floats pinned to its edges: Notion top-left, Google top-right, Slack bottom-right. At ≤959px the floats become a three-column row under the text; at ≤767px a single column of tile-and-line rows.
- **Privacy:** four promises in four columns divided by 1px warm hairlines, then two columns at ≤1099px, then rows at ≤767px.
- **Closing CTA and footer:** centered statement; footer is the mark, three link columns, then copyright and the Google disclosure (max 760px) under a hairline.
- **Legal pages:** one 760px column with a small nav row and sand table headers.

Breakpoints in use: 960-1179 (sources tightening), 1099, 959, 899, 767. Spacing runs on a loose 4px base (4, 8, 12, 16, 20, 24, 32, 44, 56, 96, 120).

## Elevation & Depth

Tonal layering first: cream canvas, sand card, white panel, then the app's own surface gray. Cards themselves (sand claims, evidence groups, review cards, the sources panel) are flat. Only objects that float over something else cast a shadow, and only the two below.

### Shadow Vocabulary
- **Window** (`0 1px 3px rgba(40, 30, 15, 0.08), 0 28px 64px -28px rgba(40, 30, 15, 0.28)`): The meeting-note window.
- **Float** (`0 1px 2px rgba(40, 30, 15, 0.08), 0 16px 40px -12px rgba(40, 30, 15, 0.26)`): The launcher (plus a `0 0 0 0.5px rgba(0,0,0,0.08)` edge), source tiles, source bubbles. The mark tile has none (BRAND.md: the logo takes no shadow or rotation).
- **Device** (`0 48px 90px -36px` and `0 20px 40px -20px` in warm brown): the iPhone and the Mac display, which stand on the card.
- **Nav hairline** (`0 1px 0` in Warm Hairline): Fades in over the first 80px of scroll. The nav's cream is 88% opaque with `blur(14px) saturate(1.4)`.

### Named Rules
**The Float-Only Rule.** A shadow means the thing sits above another surface. Cards, buttons and text never get one. Shadows are warm brown (`40, 30, 15`), never gray or black-neutral.

## Shapes

Soft and round, with the capsule reserved for actions. Radii step by the size of the container: capsule 999px for buttons and pill links; panel 24px; sand card 20px; app surfaces (launcher, evidence group, review card) 18px; tiles 16px; source bubbles 12px; note window and card panels 14px; launcher row 10px; chips and keycaps 5px; the marker 3px. Circles are the task check and the note window's dots. The grid paper is a 28px square grid of 1px lines, centered, used once.

The headline loop is the one drawn shape: a rough ellipse in an SVG path, 5px round-capped stroke in Loop Tan, tilted -2.5deg, sitting behind the word and slightly larger than it. It is decoration and hidden from assistive tech.

## Components

### Buttons
- **Shape:** capsule (999px). Ink fill, white text, 14px 28px, 17px/600. The small nav version is 8px 18px at 15px.
- **Hover / Active:** fill goes to `#000000` over 160ms; active scales to 0.98. Focus is a 2px ink outline, 3px offset, 6px radius (global `:focus-visible`).
- **Status label ("Mac beta download preparing"):** same size, Sand fill, Warm Gray text, default cursor. It is a `span`, not a control, and has no hover.
- **Pill link:** 1px ink border, transparent, 7px 12px 7px 16px, 15/20 with a small chevron; hover fills ink and turns the text white.

### Navigation
- Sticky over the canvas: mark and "Taskforce" wordmark (18.67px, 600), two text anchors (15/20, underline on hover), the small ink capsule at the right. At ≤767px the anchors are hidden and the wordmark shrinks to 16px.

### Headline with loop
- The last word of the headline (not its period) sits in an inline-block wrapper; the SVG loop is positioned at left -7%, top -10%, 110% by 124%, behind the text. The path is drawn with `stroke-dashoffset` on load.

### Meeting-note window and Marker
- White 14px window with a 44px bar (three gray dots, source icon, breadcrumb) over a page-style note: 34px SF Pro title, 16/26 list. One list item is wrapped in the marker: `#fbe49a` painted as a background at 78% height, offset to 60%, 2px side padding, 3px radius, ink text.

### Mac launcher
- White (97%) 18px surface with 8px padding: 48px search row, the app's group labels ("In Progress", "To Do"), task rows (40px min, 18px status mark, 15px title, 13px due, Overdue Red when due today or earlier), the selected row on `#edf1f7` with its source line (Evidence) nested under it, and a footer of keycaps (`↵`, `⌘K`). Chrome text is `#6e6e73` (about 5:1 on white). Keycaps are SF Pro 11px on `#f2f2f4`, 5px radius; not Mono. In the Mac scene it is a menu-bar popup: 82% white with `blur(30px) saturate(1.8)`.

### Claim cards
- Sand, 20px radius, 44px 32px 0 padding, centered 26/32 heading (min 64px tall so all three align), then a white 14px-top-radius app panel (min 260px) that is clipped by the card's bottom edge.

### Product parts (app replicas)
- **Status mark** (the app's TaskStatusMark): To Do is a 1.5px App Gray ring; In Progress an ink ring with a 50% ink dot; Done an ink disc with a white check. 16px by default, 18px in the launcher, 22px on the iPhone.
- **Task row:** 22px check circle (1.5px App Gray border) + 17/22 title + 13/18 due. Moved deadline: old value struck in a red chip, new value in a green chip. Overdue: due text only in Overdue Red.
- **Evidence:** 20px source icon (1px hairline, 5px radius, monochrome service glyph) + 15/20 quote + "date · source" meta at 13/18. `marked` wraps the quote in the marker.
- **Sources group:** 18px bordered white card, overlapped source icons (-6px) + "Sources N", then evidence rows.
- **Review card:** App Surface fill, 18px radius, 17/600 title and value, one evidence row, then two capsule buttons (Confirm ink, Dismiss white), 44px min height. Ink only.
- Service names appear as glyphs (Notion, Slack, Google) drawn as CSS masks in the current text colour, never as names.

### iPhone
- An iPhone 16 Pro drawn at its own point size (screen 393 × 852) and scaled with `zoom` (0.72, 0.66 at ≤1099px, 0.6 at ≤767px): a 4px titanium band (diagonal gray gradient), four side buttons, an 11px black bezel, a 57px-radius screen, the Dynamic Island (126 × 37), a status bar (9:41, signal, Wi-Fi, battery) and the home indicator.
- The screen is the app's one iPhone screen (HomeView): off-blue toolbar (+, account), "Review 1 / 2" over a review card, then In Progress, To Do and Done Today groups of rows (22px status mark, 17/22 title, 13/18 due). Separators are 0.5px and start at the text (36px in), as on iOS.

### Mac scene
- A MacBook display: black 12px bezel with an aluminium edge, a warm sand desktop, a translucent menu bar (app menus, the Taskforce mark highlighted as the active menu-bar item, Wi-Fi, time) and the notch. The launcher opens under the mark. Two keycaps, option and a blank space bar, float over its lower left (soft white, inner edge highlights, a 3px key wall).

### Sources panel
- Grid-paper panel, 24px radius, 1px warm hairline border. Center: 64px ink tile holding the mark in white (no shadow), title, paragraph. Floats: 64px white 16px-radius tile with a 32px glyph, and an ink 12px-radius bubble (14/19 SF Pro, max 224px, 12px meta at 64% white) with the source line and "date · place".

### Privacy grid
- Four columns; each is a 28px line icon (1.5px stroke, round caps, ink) over a 17/26 promise. Left rule 1px warm hairline, 32px inner padding, first column flush left.

### Motion
- **Easing:** everything uses `cubic-bezier(0.22, 1, 0.36, 1)` (exponential ease-out). Button state changes 160ms.
- **On load (hero):** headline, lead and CTA row sharpen out of a 10px blur and rise 24px (1000ms, delays 0 / 120 / 240ms); the scene rises 64px (1400ms, delay 360ms); the loop draws (1100ms, delay 700ms); the marker sweeps left to right on the note line (700ms, delay 1500ms) and then on the launcher quote (delay 2000ms).
- **On scroll:** the nav hairline appears over 0-80px; the hero scene opens like a lid (rotates from 14deg on X, scale 0.95 to 1, origin at its bottom edge, 2200px perspective) and the launcher lifts 72px off the note (from 768px up); section titles sharpen in; claim cards rise in sequence and each panel slides up out of its card; in Sources the mark settles, the three services gather in from their own edges, their lines pop up, and the paragraph lights line by line; each privacy icon draws itself column by column with its line following; the iPhone and the Mac display rise out of their cards, the option and space keys press, and the menu-bar popup opens under the mark; the closing statement grows into place.
- **Gate:** all scroll-tied motion sits inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`; the load sequence sits inside the media query alone. Outside them nothing animates and everything is visible.

### Named Rules
**The Clip Rule.** A container that holds scroll-animated children uses `overflow: clip`, never `hidden`. Hidden makes the container a scroll container, and the child's view timeline then tracks the card instead of the page. Claim cards and the sources panel both use clip.

**The Resting-State Rule.** Animations are written as from-only keyframes with `both` fill, so the resting CSS is the finished, visible state. Never hide an element in base CSS and reveal it with script.

## Do's and Don'ts

### Do:
- **Do** keep the page on cream (`#fcf9f4`), sand (`#f5ede2`) and white, with ink (`#1d1d1f`) for type and actions.
- **Do** make every action an ink capsule; use the sand status label when there is nothing to click yet.
- **Do** tie a source line to its task with the same marker highlight on both ends.
- **Do** end each claim card in a piece of the app, replicated with the app's own tokens under `.app-ui`.
- **Do** show services as their glyphs, never as names in text.
- **Do** keep to one motion vocabulary (blur-rise, draw, sweep, gather, light-up) on the shared ease-out.

### Don't:
- **Don't** put a small label (eyebrow, kicker) above a section title, or add section numbers.
- **Don't** use off-blue anywhere except the launcher's selected row, and never on the logo.
- **Don't** use Mono for anything but dates, numbers and shortcuts, and never on Korean text.
- **Don't** add customer logos, testimonials, pricing or compliance badges; there is no real proof to show.
- **Don't** put a shadow on a card, button or text; a shadow means the object floats.
- **Don't** mix tracks: no SF Pro on page headings, no IBM Plex inside an app replica.
- **Don't** use bold (700) in the Brand track, or Slite's orange.

### Accepted exceptions (user-requested; do not spread)
- **Grid-paper background:** the sources panel is the pinned Slite element and the only surface with a two-axis grid. It is not a texture for other sections.
- **Gradient text:** the scroll-lit paragraph (`.sources-text .lit`) clips two flat colours to the text (`#67625b` over a 40% wash) so it can light line by line. It is a scroll effect on one paragraph, not a treatment for headings or emphasis. Its unlit state is deliberately faint and exists only until the line scrolls into the lit range, and only in browsers that support scroll timelines.


## Pricing extension — 2026-10-08

The owner authorized account subscriptions and a refinement of the landing pricing surface. This supersedes the earlier no-pricing placeholder rule. Mode: Persuade. Preserve the incumbent cream canvas, sand surface, IBM Plex type, ink capsule actions, and existing color tokens. Do not use marker yellow as a discount accent.

The home page and `/en/pricing` share `PricingPlans`: a single divided comparison surface, a sand annual column, a common-allowance row, and immediate-charge/tax/renewal disclosures. Monthly is USD 9.99. Annual is USD 101.90 (USD 119.88 × 85%, rounded to cents), with the twelve-payment comparison visibly struck through and a plain “Save 15%” label. The free trial is a separate download action; choosing a subscription does not promise a deferred charge.

Stack the plan columns on mobile, keep each amount with its billing period, and retain native details/summary for billing questions. Reuse the existing palette and capsule interaction states; no new design tokens or image assets are needed. Local browser evidence covers 390, 900, 1312, and the user's 1710px viewport. This is visual evidence, not a claim that production checkout has opened.
