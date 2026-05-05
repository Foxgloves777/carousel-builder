# carousel-builder

A Claude Code plugin that turns any topic, sermon, or block of content into a polished 10-slide Instagram carousel (1080x1350) — no design or code skills required.

Conversation in. PNGs out.

## What you get

- **Narrative-driven slides.** Every carousel follows a hook → tension → reveal → CTA arc. No random quote dumps.
- **Native-resolution export.** PNGs render at 1080x1350 directly in headless Chrome — no upscaling, no blur.
- **Brand-overridable.** Ships neutral. On first use, Claude asks you for your colors, fonts, brand handle, and footer details — saved per-project so future carousels stay on-brand.
- **15+ palette presets.** Curated combinations with notes on when each one fits the message.
- **Slide pattern library.** Hooks, contrast layouts, scripture blocks, numbered lists, big-statement closers — Claude picks what fits each slide.

## Install

Open Claude Code and run:

```
/plugin marketplace add Foxgloves777/carousel-builder
/plugin install carousel-builder@carousel-builder
```

That's it. The skill is now available in any Claude Code session on this machine.

## Use it

In any Claude Code session:

```
/carousel
```

Or just ask in plain English:

> "Build me a carousel from this sermon transcript"

Claude will:

1. Ask for your source content
2. Propose a 10-slide narrative arc — wait for your approval
3. Pick (or ask for) a palette that matches the message
4. Generate the HTML + export script
5. Export 10 PNGs at 1080x1350 to a folder you specify

## First-run setup

The first time you build a carousel in a project, Claude will ask:

- **Brand handle** (e.g. `@yourhandle`) for the footer
- **Footer details** (church name, meeting time, location, secondary handle)
- **Default fonts** (defaults to Playfair Display + Inter — both free Google Fonts)
- **Whether to save as a `brand.json`** so subsequent carousels in this project skip the setup

## Requirements

- Node.js 18+ (for the export pipeline)
- `puppeteer` npm package — Claude will install it automatically the first time you export

## How it works

Under the hood, every carousel is:

- A static HTML file with 10 slides at 380x475 preview size (so you can see all 10 in your browser before export)
- An export script that renders each slide at native 1080x1350 by scaling every CSS value through a constant `S = 1080/380`
- All text rendered in actual web fonts via `document.fonts.ready` — never falls back to system fonts
- No SVG noise textures, no filters that tank Puppeteer's render reliability

The full methodology is in `skills/carousel-builder/SKILL.md` if you want to read it.

## License

MIT — use it, fork it, build on it. If you make something cool, send it our way.
