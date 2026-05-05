# carousel-builder

A Claude skill that turns any topic, sermon, or block of content into a polished 10-slide Instagram carousel (1080x1350) — no design or code skills required.

Conversation in. PNGs out.

## What you get

- **Narrative-driven slides.** Every carousel follows a hook → tension → reveal → CTA arc. No random quote dumps.
- **Native-resolution export.** PNGs render at 1080x1350 directly in headless Chrome — no upscaling, no blur.
- **Brand-overridable.** Ships neutral. On first use, Claude asks you for your colors, fonts, brand handle, and footer details — saved per-project so future carousels stay on-brand.
- **15+ palette presets.** Curated combinations with notes on when each one fits the message.
- **Slide pattern library.** Hooks, contrast layouts, scripture blocks, numbered lists, big-statement closers — Claude picks what fits each slide.

---

## Install

### 🟢 Easiest method — Manual install (works everywhere, no Terminal needed)

This works in every Claude Code setup — Mac desktop app, Windows, CLI, managed accounts, anything.

**1. Download this repo as a ZIP**
Click the green **`Code`** button at the top of this page → **Download ZIP**.

**2. Unzip the file**
Double-click the downloaded ZIP. You'll get a folder called `carousel-builder-main`.

**3. Copy the skill folder into Claude's skills directory**

Open Finder, press **Cmd+Shift+G**, paste this path, and hit Enter:
```
~/.claude/skills/
```

If that folder doesn't exist yet, create it. Then drag the **`carousel-builder`** folder from `carousel-builder-main/skills/` into `~/.claude/skills/`.

**4. Restart Claude Code**
Quit Claude completely (Cmd+Q) and reopen it.

**Done.** In any Claude session, just say *"build me a carousel about [topic]"* and the skill kicks in.

---

### 🔵 Alternative — CLI install (Terminal users)

If you're comfortable with the Terminal, you can use the Claude Code CLI:

**1. Open Terminal.app on your Mac**

**2. Start the Claude Code CLI**
```bash
claude
```

**3. In the Claude session, run these two commands**
```
/plugin marketplace add Foxgloves777/carousel-builder
/plugin install carousel-builder@carousel-builder
```

⚠️ **Important:** The `/plugin` command **only works in the Claude Code Terminal CLI** — it does NOT work in the Claude desktop app's chat interface. If you typed `/plugin` in the desktop app and got *"isn't available in this environment"*, that's why. Use the manual install above instead, or run `claude` in Terminal.

---

## Use it

In any Claude session (after install), just ask in plain English:

> "Build me a carousel from this sermon"
> "Make me a carousel about [topic]"
> "Design Instagram slides for this content"

Claude will:

1. Ask for your source content
2. Propose a 10-slide narrative arc — wait for your approval
3. Pick (or ask for) a palette that matches the message
4. Generate the HTML + export script
5. Export 10 PNGs at 1080x1350 to a folder you specify

---

## First-run setup

The first time you build a carousel in a project, Claude will ask:

- **Brand handle** (e.g. `@yourhandle`) for the footer
- **Footer details** (church name, meeting time, location, secondary handle)
- **Default fonts** (defaults to Playfair Display + Inter — both free Google Fonts)
- **Whether to save as a `brand.json`** so subsequent carousels in this project skip the setup

---

## Requirements

- Claude Code (any recent version)
- Node.js 18+ (for the export pipeline) — most Macs already have this
- The first time you export, Claude will install `puppeteer` automatically

---

## How it works (under the hood)

Every carousel is:

- A static HTML file with 10 slides at 380x475 preview size (so you can see all 10 in your browser before export)
- An export script that renders each slide at native 1080x1350 by scaling every CSS value through a constant `S = 1080/380`
- All text rendered in actual web fonts via `document.fonts.ready` — never falls back to system fonts
- No SVG noise textures, no filters that tank Puppeteer's render reliability

The full methodology is in `skills/carousel-builder/SKILL.md` if you want to read it.

---

## License

MIT — use it, fork it, build on it. If you make something cool, send it our way.
