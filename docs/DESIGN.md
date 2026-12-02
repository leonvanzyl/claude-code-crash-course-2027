# Oak & Barrel design system

The look is **dinner by firelight**: a dark, textured room, plates that glow out of the dark, and one ember-orange accent that only appears where we want the guest to act. Serif type throughout, set large and calm. Everything else stays quiet so the food and the booking button carry the page.

This file is the source of truth for every page and component. Menu content (items, prices, dietary labels, beers) still comes from [oak-and-barrel-menu.csv](oak-and-barrel-menu.csv); contact details and hours come from [AGENTS.md](../AGENTS.md).

---

## 1. Principles

1. **Dark room, lit plates.** Backgrounds are near-black. The brightest things on screen are food (plates, photos, illustrations) and the primary button.
2. **Orange is for action.** Ember orange is used for the primary button, the last line of the hero headline, the "open now" state and focus rings. Nowhere else. Prices, headings and icons stay bone white or ash grey.
3. **Plates break the frame.** Round plates overlap the edge of the card or panel they sit in. That overlap is the signature move; use it once per section, not on everything.
4. **Two-column section heads.** Big serif heading on the left, a short muted sentence on the right, both on the same baseline row. No eyebrow labels above headings.
5. **Texture, not gradients.** Large surfaces (hero, booking panel) use a fine stone/leather noise texture. No colour gradients or glow blobs as decoration.
6. **One moment of motion.** The hero has a single load sequence (headline rises, plate turns into place). Sections do not fade in on scroll.

---

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--coal` | `#0A0A0A` | Page background, footer |
| `--char` | `#1A1A1A` | Textured surfaces: hero, booking panel |
| `--slate` | `#151515` | Cards, menu panel, floating panels |
| `--line` | `rgba(255,255,255,.08)` | Card borders, dividers, dotted price leaders |
| `--bone` | `#F4F1EC` | Primary text, headings, prices |
| `--ash` | `#A29D96` | Secondary text, descriptions, captions |
| `--ember` | `#F47B20` | Primary button, hero accent line, focus ring, "open now" |
| `--ember-hi` | `#FF9443` | Primary button hover |
| `--paper` | `#FFFFFF` | Booking form card only |
| `--ink` | `#151515` | Text on paper and on ember |

Contrast rules:
- Text on `--ember` is always `--ink` (≈ 7:1). Never white on orange.
- `--ash` on `--coal` and `--slate` passes AA for body text; don't go dimmer than `--ash` for anything a guest must read.
- Dietary tags use outline pills in `--ash` with a `--line` border, not coloured fills.

Beer colours (tap list swatches only): pilsner `#F2D27A`, wheat `#F4C56A`, IPA `#F0B94F`, amber `#C9782C`, porter `#2B160C` with a light border, sour `#D9677A`.

---

## 3. Typography

| Role | Family | Weight | Notes |
|---|---|---|---|
| Display & headings | **Playfair Display** | 400 / 500 | Tight leading (1.02–1.1), slight negative tracking (-0.01em) |
| Body, UI, labels | **Source Serif 4** | 400 / 600 | Optical sizes on; line-height 1.6 |

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet">
```

Scale (classic typographic scale, px):

| Token | Size | Use |
|---|---|---|
| `--t-display` | `clamp(48px, 7.2vw, 96px)` | Hero headline only |
| `--t-h2` | `clamp(36px, 4.6vw, 56px)` | Section headings |
| `--t-h3` | `24px` | Card titles, dish names |
| `--t-lead` | `19px` | Hero and section intro text |
| `--t-body` | `17px` | Body (16px under 560px) |
| `--t-small` | `14px` | Captions, descriptions in dense lists, form labels |

Rules:
- Sentence case everywhere. No all-caps labels, no tracked-out eyebrows.
- The hero headline is the only place a line changes colour: its **last line** is set in `--ember`. Section headings are single-colour bone.
- Keep body measure under ~70 characters (`max-width: 34em`).
- Prices are set in Playfair Display, bone, tabular feel: `$48`, `$4.50` (drop `.00`).

---

## 4. Layout

- Container: `width: min(1200px, 100% - 48px)` (32px gutter total under 560px → 16px each side).
- Section rhythm: `112px` vertical padding desktop, `72px` under 860px.
- Text is **left-aligned**. Centre alignment only for dish names inside dish cards.

Hero (desktop):
```
┌───────────────────────────────────────────────────────────┐
│ Oak & Barrel        Menu  On tap  Families  Visit  [Book ●↗]│
│                                                           │
│ Steak, sushi        ⤳ (hand-drawn arrow)    ╭──────────╮  │
│ and a cold pint                            ╱   PLATE    ╲ │
│ by the fire.   ← ember                     │  (steak)    │ │
│ Lead text…                                  ╲           ╱ │
│ [Book a table ●↗]      ┌ floating panel ──┐  ╰──────────╯  │
│ Open Tue–Sun…          │ ◦ The grill      │ (overlaps plate)│
│                        │ ◦ The sushi bar  │                │
│                        │ ◦ Kids menu      │                │
│                        └──────────────────┘                │
└───────────────────────────────────────────────────────────┘
```
Mobile: headline → lead → button → plate (≈ 88% width) → floating panel pulled up over the plate's lower edge by ~48px.

Section head:
```
Big serif heading,                          Short muted sentence
two lines max                               that explains the section.
```
Under 860px the sentence drops below the heading.

---

## 5. Components

### Primary button
Ember pill, ink label, with a black circle on the right holding a white ↗ icon.
```
[  Book a table  (●↗) ]
```
- Height 52px (44px in the nav), padding `6px 6px 6px 22px`, radius `999px`.
- Circle: 40px (32px in nav), `--coal` background, 18px icon.
- Hover: background `--ember-hi`, icon nudges 2px up-right.
- Label says exactly what happens: "Book a table", "Request this table", "See the full menu".

### Ghost button
Transparent, 1px `--line` border, bone label, same pill shape, no circle. Secondary actions only.

### Plate
A round dark ceramic plate that food sits on. Until real photography exists, plates are rendered in CSS (`.plate`) with an SVG illustration on top; when photos arrive, use top-down photos of the dish on a dark plate, cropped to a circle.
- Background: layered radial gradients (dark well, lighter rim, rim highlight) + `box-shadow: 0 40px 80px -24px #000`.
- Garnish specks (sesame, salt, pepper) are optional, white at 70–90% opacity.
- Always `aria-hidden` when decorative; real photos need meaningful `alt`.

### Floating panel
`--slate` at 88% opacity with `backdrop-filter: blur(10px)`, 1px `--line` border, radius 18px, padding 22px 26px. Rows: 22px line icon (bone) + title (Playfair 19px) + one-line description (`--ash`, 14px). Used in the hero only.

### Dish card
```
      ╭──────╮        ← plate overlaps the top edge by ~45%
 ┌───╱  PLATE ╲───┐
 │   ╰────────╯   │
 │   Dish name    │  ← Playfair 24px, centred
 │  description   │  ← ash, 14px, centred
 │ $48       [GF] │  ← price left, dietary tag right
 └────────────────┘
```
`--slate`, radius 18px, 1px `--line` border. Three across on desktop, one per row under 860px.

### Menu panel
Tabs as pills (unselected: ash label + `--line` border; selected: bone background + ink label). The panel is `--slate`, radius 20px, two-column list on desktop: name — dotted leader — price, description below in `--ash`. Sub-headings in Playfair 24px with a hairline that runs to the right edge. Keep the legend for V / VG / GF / Spicy and the allergy note under the panel.

### Testimonial card
`--slate`, radius 16px. Top row: 36px initial avatar (bone on `--char`) + name (600) + context line (`--ash`, 13px). Then the quote in Source Serif 16px. No star ratings.

### Booking block
Full-width textured `--char` panel, radius 24px. Left: hours, address, phone and the live open/closed pill. Right: a white `--paper` form card (radius 16px, padding 28px) that sits inside the panel with 24px inset. Inputs: 1px `#DEDAD4` border, radius 10px, 48px tall, ink text; focus = 2px `--ember` ring. Full-width primary button at the bottom.

### Nav
Transparent over the hero, `--coal` at 92% with blur once scrolled. Wordmark "Oak & Barrel" in Playfair 24px. Links in Source Serif 16px, bone at 80% → 100% on hover. Primary button at the right. Under 860px: hamburger, links drop down as a full-width `--coal` sheet.

### 3D floor plan (booking page)
A cut-away model of the dining room, like an architect's model lit for dinner service: the room sits on a dark slab, back walls full height, front walls cut low so you can see in. On the booking page the model **is** the page: it fills the whole viewport under the nav on a textured `--char` background, and the controls float over it. Soft, slightly rounded shapes (stylised, never toy-like), warm key light with soft shadows, ACES tone mapping, a lit fire on the west wall and brass pendants over the tables. Built with Three.js; no external models.

Scene palette (3D materials only, never for UI):

| Token | Hex | Use |
|---|---|---|
| `--oak-floor` | `#3A2A1E` | Floor planks (procedural texture, darker seams) |
| `--oak` | `#8A5E3B` | Table tops, counters, mantel |
| `--oak-dim` | `#2E2620` | Table tops and chairs that are booked or don't fit |
| `--leather` | `#5A3424` | Chair seats, booth upholstery |
| `--brass` | `#B08A55` | Pendant shades, stool frames, barrel hoops |
| `--stone` | `#3B3733` | Fireplace, kitchen tiles |
| `--foliage` | `#2F3B2A` | Plants |
| `--porcelain` | `#E9E4DC` | Plates and the "reserved" tent card |
| Fire / grill | `--ember`, `--ember-hi` | Emissive coals and flames (additive, so overlaps glow hotter), plus their warm point lights |
| Lamp glow | `#FFD9A0` | Bulbs, heat lamps and the hot core of the fire |

Table states:
- **Available** – oak top, a faint `--bone` ring on the floor, label pill in `--slate` with bone text. Hover lifts the ring opacity.
- **Selected** – `--ember` floor ring and an ember label pill with `--ink` text (orange = the guest's action).
- **Booked** – `--oak-dim` top with a porcelain "reserved" tent card, ash label "Booked", not clickable.
- **Doesn't fit the party** – `--oak-dim`, no ring, small ash label.

Labels are HTML (CSS2D) pills in Source Serif 13px so they stay crisp. Zone names (Fireside, Booths, Sushi bar…) sit on the floor in italic ash.

Overlays on the full-screen map:
- **Filter bar** (top, left of the table card): floating panel style with the page title in Playfair and dark form controls: `rgba(255,255,255,.05)` fill, `rgba(255,255,255,.16)` border, radius 10px, 44px tall, bone text, `--ash` 13px labels, `--ember` focus ring. Under 860px it collapses to the title plus a pill showing "Wed 2 Dec · 19:00 · 2 guests" that opens the fields.
- **Table card** (top right, 370px; 330px under 1180px): the white `--paper` booking card, scrolling on its own. Under 860px it becomes a bottom sheet (up to ~54% of the screen) with the free tables in one horizontally scrolling row.
- **Legend + Reset view** (bottom left): a pill-shaped floating panel and a ghost button.
- The camera frames the room inside the space the overlays leave free (a view offset, so the room is centred in that space, not behind a panel). Opening the filters or the sheet never moves the camera on its own; choosing a table on a phone glides it into the visible area above the sheet. Every table in the map is also listed as a button in the side card, so the page works by keyboard and screen reader without the canvas. Motion in the model: see section 7.

### Promo film
A 15-second film (no sound) on the homepage, between the hero and the signature dishes, under a normal two-column section head.
- Frame: `--slate`, 1px `--line` border, radius 20px (16px under 560px), 16:9, `overflow: hidden`.
- Never autoplays (see Motion). The poster is the film's opening title over the fire. A centred 76px `--coal` circle (60px under 560px) with a 1px light border and a white line play icon starts it; native controls appear once it plays.
- The film's source is the Remotion project in `promo-video/`; the rendered file and poster live in `media/`. Inside the film, use only what this file defines: footage graded dark so food carries the frame, captions in the floating panel style (line icon + Playfair title + ash line), and a closing card that repeats the hero (textured `--char`, headline with its `--ember` last line, plate, primary button, hours).
- B-roll comes from free-licence stock (Mixkit). It may only show food and drink we actually serve, and the captions may only quote the menu CSV and the site copy.

### Icons
1.75px stroke line icons, round caps, 22–24px, `currentColor`. No filled icon tiles or coloured icon backgrounds.

---

## 6. Texture

Use an inline SVG `feTurbulence` noise as a background image over `--char` at ~35% opacity for the hero and booking panel. Don't use it on cards or the page background.

---

## 7. Motion

- Hero load (once): headline lines rise 24px and fade in, staggered 80ms; the plate rotates from -8° to 0° and fades in over 900ms; the floating panel follows 300ms later.
- Interaction motion only: button hover, tab change (panel fades in 250ms), mobile menu sheet slides down.
- The promo film plays only when the guest presses play. Inside the film, text and panels use the same rise (24px at web scale, fade, `cubic-bezier(.2,.7,.2,1)`) and the plate the same -8° turn; clips cross-fade.
- 3D floor plan: one intro camera sweep on load (~2.2s, ease in-out), easing to a chosen table (~650ms), and quiet ambient life in the room: the fire's flames flicker and its light breathes, grill coals glow and fade, candle flames flicker, pendants sway by under a degree, and the chosen table's ember ring pulses gently. Nothing else moves on its own.
- No scroll-triggered reveals, no marquee, no floating particles.
- `prefers-reduced-motion: reduce` disables all of the above.

---

## 8. Accessibility & mobile

- Every page works from 320px wide with no horizontal scroll.
- Visible focus: `outline: 2px solid var(--ember); outline-offset: 3px` on all interactive elements.
- Touch targets ≥ 44px.
- Tabs follow the ARIA tabs pattern (arrow keys move between tabs).
- Decorative plates, doodles and textures are `aria-hidden="true"`.

---

## 9. Don'ts

- No cream/paper page backgrounds; the paper colour is only for the booking form.
- No orange prices, orange headings or orange icons.
- No ALL-CAPS eyebrow labels, no numbered section markers, no star ratings.
- No gradient blobs, glows or particle effects.
- Don't invent menu items, prices or photos of dishes we don't serve.
