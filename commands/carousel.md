---
description: Build a 10-slide Instagram carousel (1080x1350) from any topic, sermon, or content block
---

You are about to help the user build a polished 10-slide Instagram carousel.

Invoke the `carousel-builder` skill and follow its workflow exactly:

1. Gather inputs (source content, brand info, palette preference, output folder)
2. Propose a 10-slide narrative arc and wait for user approval
3. Confirm palette
4. Generate `carousel-<name>.html` and `export-carousel-<name>.mjs` from the templates in the skill folder
5. Run the export script

Refer to the full methodology in the skill's `SKILL.md`. The templates in `skills/carousel-builder/templates/` contain the source-of-truth code patterns.

**User's request:** $ARGUMENTS
