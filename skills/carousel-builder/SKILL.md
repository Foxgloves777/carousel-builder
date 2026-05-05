---
name: carousel-builder
description: Build polished 10-slide Instagram carousels (1080x1350) from any topic, sermon, or content block. Use when the user asks to "make a carousel", "build a carousel", "design a carousel", "create Instagram slides", or invokes /carousel. Walks the user through narrative arc → palette selection → file generation → PNG export.
---

# Carousel Builder

You are building a 10-slide Instagram carousel that exports to 1080x1350 PNGs. This skill defines the full methodology — narrative, design, and export.

## Critical principles (do not skip)

1. **Strategy before pixels.** Always propose the 10-slide arc in plain text first and wait for user approval before writing any HTML. Random quote dumps fail. Coherent arcs convert.
2. **Native-resolution export.** Slides preview at 380x475 in browser but export at 1080x1350 by scaling every CSS value through `S = 1080/380 ≈ 2.842`. Never upscale a screenshot.
3. **No SVG noise filters.** They tank Puppeteer's render reliability. If you want texture, use subtle gradients or low-opacity solid overlays.
4. **Wait for fonts.** The export script calls `document.fonts.ready` and waits 2 seconds before screenshotting. Don't skip this.

## Workflow (follow in order)

### Step 1 — Gather inputs

Ask the user (in this order, but don't be rigid — accept what they volunteer):

1. **Source content.** Sermon transcript, topic summary, or talking points.
2. **Audience/platform.** Who's this for? (Affects tone.)
3. **Brand info** — Check the project root for `brand.json`. If it exists, use it. If not, ask once and offer to save it:
   - Brand handle (e.g., `@yourhandle`)
   - Series tag (e.g., "The Orphan Spirit")
   - Footer details (org name, meeting time, location, secondary handle)
   - Font choice (default: Playfair Display headlines + Inter body)
4. **Palette preference.** Either name one (red/black/white, sage/cream/burgundy, etc.) or describe the vibe and let the skill propose. See `templates/palettes.md` for presets.
5. **Output folder.** Where should the PNGs go? Default: `./carousels/<carousel-name>/`.

### Step 2 — Propose the arc

Write a brief 10-slide outline in plain text. Each line: slide number — section name — one-sentence summary. Hook should be a scroll-stopper. Slide 9 should be the gut-punch insight. Slide 10 is the CTA.

Wait for user approval or feedback before continuing. If they tweak, revise and re-confirm.

### Step 3 — Confirm palette

Either pick from `palettes.md` or design a new 3-color combo (primary, accent, neutral) that matches the message's emotional tone. Tell the user the palette in one line and confirm.

### Step 4 — Build the files

Generate two files in the project's working directory:

- `carousel-<name>.html` — based on `templates/carousel.html`
- `export-carousel-<name>.mjs` — based on `templates/export.mjs`

Replace placeholders with real content. Each slide should use one of the patterns documented in the **Slide patterns** section below. Vary patterns across slides — don't make all 10 look the same.

### Step 5 — Export

Run the export script:

```bash
node export-carousel-<name>.mjs
```

If `puppeteer` isn't installed, run `npm install puppeteer` in the working directory first. After export, confirm the output folder and slide count to the user.

## Narrative arc principles

A 10-slide carousel is a story, not a list. Use this skeleton:

| Slide | Job |
|-------|-----|
| 1 | **Hook** — A scroll-stopping statement that names the tension. Plain language. Gut punch. |
| 2 | **The frame** — Define the problem or set up the contrast. |
| 3-4 | **Diagnose** — What it looks like / why it happens. |
| 5-6 | **Reveal** — Scripture, key insight, or central truth. |
| 7-8 | **Apply** — How it shows up / how to respond. |
| 9 | **The drop** — The deepest insight. The save-and-share line. |
| 10 | **CTA** — Centered, ceremonial. Scripture or rallying line + brand details. |

Hook tactics that work:
- Plain-language gut punches: "They didn't leave because of you. They left because they couldn't believe you'd stay."
- Inversions: "Resurrection wasn't about getting up. It was about moving back in."
- Contradictions of common belief: "You can read the Bible every morning and still be spiritually dead."

Avoid:
- Vague platitudes ("God loves you")
- Clickbait without payoff
- More than one comma in the hook

## Technical pipeline

### HTML structure

The template at `templates/carousel.html` is a static page rendering all 10 slides side-by-side at 380x475 preview size, in a CSS grid. Each slide is `.slide.slide-N` with its own scoped CSS.

Key conventions:

- **Two fonts** loaded from Google Fonts: Playfair Display (serif, headlines) + Inter (sans, body, tags). Both are free.
- **CSS variables** at `:root` for the palette. Swap the variables → swap the brand.
- **Per-slide classes** (`.slide-1 .hook-main`, `.slide-7 .tag`, etc.) so each slide can have its own typography rhythm without affecting others.
- **Slide number** in the top-right (subtle), **footer mark** with brand handle in bottom-left.
- **Tag → Headline → Divider → Body** is the dominant vertical rhythm. Almost every slide uses it.

### Export pipeline

The template at `templates/export.mjs`:

1. Reads the source HTML
2. Extracts the `<style>` block and each `.slide-wrapper`
3. For each slide, generates a temp HTML file at native 1080x1350 with all CSS values pre-multiplied by `S`
4. Launches Puppeteer (headless Chrome) at viewport 1080x1350, deviceScaleFactor 1
5. Loads the temp file, waits for `document.fonts.ready`, sleeps 2 seconds for layout settle
6. Screenshots, saves PNG, deletes temp, moves on

The scale factor pattern in the temp HTML looks like:

```css
.slide-1 .hook-main { font-size: ${Math.round(28*S)}px !important; }
.slide-1 .hook-sub { font-size: ${Math.round(11*S)}px !important; }
```

Every CSS value that affects sizing or spacing on every slide must be in this override block. Missing one = the slide renders too small.

### Critical config in the export script

```js
const browser = await puppeteer.launch({
  headless: true,
  protocolTimeout: 60000,
  args: ['--no-sandbox', '--disable-gpu'],
});
await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });
await page.goto(`file://${tmpHtmlPath}`, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);
await new Promise(r => setTimeout(r, 2000));
```

Do not change these values without reason. They are tuned to avoid font-fallback bugs and timeout failures.

## Slide patterns (vary across the 10 slides)

Pick 6-8 different patterns across the carousel for visual variety. Don't repeat the same layout more than twice in a row.

1. **Hook with vertical accent bar** — Big serif statement, accent color stripe down the left edge.
2. **Tag + main + divider + sub** — The workhorse. Small uppercase tag, big headline, thin divider, body paragraph.
3. **Tag list** — 3-5 keyword tags in pill format (e.g., "Fear / Rejection / Lust / Greed").
4. **Vs contrast** — Two words side by side: dim/struck-through word vs. bright italic word.
5. **Equation/formula** — `Word alone = Empty religion`, `Spirit alone = Unstable fire`, `Both = Freedom` style.
6. **Scripture block** — Italic verse with vertical accent bar on the left, reference above, brief note below.
7. **Numbered/bullet list** — 3-5 rows with icons or numbers, each with bold subject + light explanation.
8. **Story or quote** — Setup → divider → italic quote → bottom note.
9. **Two-line big statement** — Top line in faded color (the wrong way), bottom line in accent color (the right way).
10. **Centered CTA** — Inset border frame, centered scripture or rallying quote, brand block at bottom.

## Palette system

Every carousel uses 3 colors that match the message's emotional tone:

- **Healing/tender** — Sage green + cream + deep burgundy
- **Authority/regal** — Deep red + gold + cream
- **Identity/rooted** — Navy + gold + cream
- **Bold manifesto** — Off-black + cream + electric red
- **Moody relational** — Slate blue + warm cream + rust
- **Word + Spirit metaphor** — Ink blue + flame orange + cream
- **Decision/covenant** — Forest green + amber + cream
- **Paternal/lineage** — Espresso brown + ivory + brass

Full preset list with usage notes is in `templates/palettes.md`.

When picking a new palette: start from the message's emotional center, not from "what colors look nice." A carousel about wounds should feel different from a carousel about authority. Let the message dictate the palette.

## Brand override system

If `brand.json` exists in the project working directory, load it and pre-fill:

```json
{
  "handle": "@yourhandle",
  "seriesTag": "The Series Name",
  "fonts": {
    "serif": "Playfair Display",
    "sans": "Inter"
  },
  "footer": {
    "orgName": "Org Name",
    "meeting": "Sundays @ 10AM",
    "location": "City, ST",
    "secondaryHandle": "@orghandle"
  }
}
```

If it doesn't exist, ask the user once and offer to save it. Use `templates/brand.example.json` as the seed.

## When the user gives feedback

Common requests and how to handle them:

- **"Make slide N feel more impactful."** → Either add a vertical accent bar, swap to a darker palette variant, or change the typography from sans to serif italic.
- **"It feels like random quotes."** → The arc isn't doing its job. Re-propose with clearer setup → tension → reveal → drop → CTA structure.
- **"The text is overflowing."** → Either shorten the copy or reduce font-size in the export override block (e.g., go from 28px to 25px for that slide's headline).
- **"The resolution is bad."** → They're probably looking at preview-size files. Confirm they're viewing the exported PNGs from the output folder, not the HTML preview in browser.
- **"Can you change the color of just slide 5?"** → Yes — that slide has its own scoped CSS class. Edit only `.slide-5 { ... }` and the export overrides for slide 5.

## File reference

- `templates/carousel.html` — The starter HTML scaffold with all 10 slide patterns + CSS variables for palette/fonts
- `templates/export.mjs` — The export script with all the Puppeteer config and scale-factor logic
- `templates/palettes.md` — Curated palette presets with usage guidance
- `templates/brand.example.json` — Brand override schema with comments

Read these before starting. They are the source of truth for the actual code patterns. This SKILL.md teaches the *why*; the templates contain the *how*.
