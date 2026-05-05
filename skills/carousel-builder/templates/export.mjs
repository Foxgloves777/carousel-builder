/**
 * CAROUSEL EXPORT SCRIPT
 *
 * Renders each slide of carousel-<NAME>.html at native 1080x1350 and saves as PNG.
 * Uses Puppeteer (headless Chrome) and pre-multiplies CSS values by S = 1080/380.
 *
 * REQUIRED REPLACEMENTS:
 *   {{SOURCE_HTML}}   — relative path to source HTML, e.g. './carousel-orphan-spirit.html'
 *   {{OUTPUT_DIR}}    — absolute path to output folder, e.g. '/Users/me/exports/orphan-spirit'
 *   {{TMP_DIR}}       — temp folder name (any unique string), e.g. 'tmp-orphan'
 *
 * USAGE:
 *   1. Replace placeholders above
 *   2. Add export overrides for any custom slide-N CSS classes you used (see CUSTOM OVERRIDES section)
 *   3. Run: node export-carousel-<NAME>.mjs
 */

import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceHtmlPath = path.join(__dirname, '{{SOURCE_HTML}}');
const outputDir = '{{OUTPUT_DIR}}';
const tmpDir = path.join(__dirname, '{{TMP_DIR}}');

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

const W = 1080;
const H = 1350;
const S = W / 380;  // Scale factor: every CSS value gets multiplied by this

const originalHtml = fs.readFileSync(sourceHtmlPath, 'utf-8');

function makeSingleSlideHtml(slideIndex) {
  const styleMatch = originalHtml.match(/<style>([\s\S]*?)<\/style>/);
  const styles = styleMatch ? styleMatch[1] : '';

  const slideRegex = /<div class="slide-wrapper">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g;
  const slides = [];
  let match;
  while ((match = slideRegex.exec(originalHtml)) !== null) slides.push(match[0]);
  const slideHtml = slides[slideIndex] || '';

  return `<!DOCTYPE html>
<html><head>
<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap" rel="stylesheet">
<style>
${styles}

/* === BASE OVERRIDES (apply to every slide) === */
body { margin: 0 !important; padding: 0 !important; background: #000 !important; width: ${W}px !important; height: ${H}px !important; overflow: hidden !important; }
h1, .label { display: none !important; }
.slides-grid { display: block !important; padding: 0 !important; margin: 0 !important; max-width: none !important; }
.slide-wrapper { margin: 0 !important; padding: 0 !important; }
.slide { width: ${W}px !important; height: ${H}px !important; margin: 0 !important; }
.slide-inner { padding: ${Math.round(44*S)}px ${Math.round(38*S)}px !important; }
.slide-number { top: ${Math.round(18*S)}px !important; right: ${Math.round(22*S)}px !important; font-size: ${Math.round(10*S)}px !important; letter-spacing: ${Math.round(2*S)}px !important; }
.footer-mark { bottom: ${Math.round(18*S)}px !important; left: ${Math.round(38*S)}px !important; right: ${Math.round(38*S)}px !important; }
.footer-mark .brand { font-size: ${Math.round(8*S)}px !important; letter-spacing: ${Math.round(4*S)}px !important; }
.footer-mark .accent-line { width: ${Math.round(32*S)}px !important; height: ${Math.round(2*S)}px !important; }

/* === SLIDE-SPECIFIC OVERRIDES === */
/* Every CSS value in slide CSS that affects sizing must be repeated here, multiplied by S. */

/* SLIDE 1 — Hook */
.slide-1::after { width: ${Math.round(4*S)}px !important; }
.slide-1 .series-tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(28*S)}px !important; }
.slide-1 .hook-main { font-size: ${Math.round(28*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-1 .hook-sub { font-size: ${Math.round(12*S)}px !important; }

/* SLIDE 2 — Workhorse */
.slide-2 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(28*S)}px !important; }
.slide-2 .main-text { font-size: ${Math.round(25*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; }
.slide-2 .divider { width: ${Math.round(40*S)}px !important; height: ${Math.round(2*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-2 .sub-text { font-size: ${Math.round(11*S)}px !important; }

/* SLIDE 3 — Pill tags */
.slide-3 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; }
.slide-3 .main-text { font-size: ${Math.round(22*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-3 .pill-tags { gap: ${Math.round(10*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-3 .pill-tag { font-size: ${Math.round(10*S)}px !important; letter-spacing: ${Math.round(3*S)}px !important; padding: ${Math.round(8*S)}px ${Math.round(16*S)}px !important; border-width: ${Math.round(1.5*S)}px !important; }
.slide-3 .bottom-text { font-size: ${Math.round(11*S)}px !important; }

/* SLIDE 4 — Vs contrast */
.slide-4 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-4 .contrast-row { gap: ${Math.round(14*S)}px !important; margin-bottom: ${Math.round(14*S)}px !important; }
.slide-4 .dim-word { font-size: ${Math.round(28*S)}px !important; }
.slide-4 .vs { font-size: ${Math.round(11*S)}px !important; letter-spacing: ${Math.round(3*S)}px !important; }
.slide-4 .bright-word { font-size: ${Math.round(32*S)}px !important; }
.slide-4 .main-statement { font-size: ${Math.round(19*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; margin-top: ${Math.round(12*S)}px !important; }
.slide-4 .slide-divider { width: ${Math.round(48*S)}px !important; height: ${Math.round(2*S)}px !important; margin-bottom: ${Math.round(20*S)}px !important; }
.slide-4 .explain { font-size: ${Math.round(11*S)}px !important; }

/* SLIDE 5 — Equation */
.slide-5 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; }
.slide-5 .equation { gap: ${Math.round(12*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-5 .eq-row { gap: ${Math.round(12*S)}px !important; padding: ${Math.round(12*S)}px ${Math.round(14*S)}px !important; border-left-width: ${Math.round(3*S)}px !important; }
.slide-5 .eq-side { font-size: ${Math.round(13*S)}px !important; min-width: ${Math.round(95*S)}px !important; }
.slide-5 .eq-equals { font-size: ${Math.round(12*S)}px !important; }
.slide-5 .eq-result { font-size: ${Math.round(11*S)}px !important; }

/* SLIDE 6 — Scripture */
.slide-6 .ref { font-size: ${Math.round(10*S)}px !important; letter-spacing: ${Math.round(4*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; }
.slide-6 .verse { font-size: ${Math.round(19*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; border-left-width: ${Math.round(3*S)}px !important; padding-left: ${Math.round(20*S)}px !important; }
.slide-6 .verse-note { font-size: ${Math.round(11*S)}px !important; padding-left: ${Math.round(23*S)}px !important; }

/* SLIDE 7 — Numbered list */
.slide-7 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-7 .heading { font-size: ${Math.round(22*S)}px !important; margin-bottom: ${Math.round(18*S)}px !important; }
.slide-7 .num-list { gap: ${Math.round(9*S)}px !important; }
.slide-7 .num-row { gap: ${Math.round(12*S)}px !important; padding: ${Math.round(9*S)}px ${Math.round(12*S)}px !important; border-left-width: ${Math.round(2*S)}px !important; }
.slide-7 .num-icon { font-size: ${Math.round(11*S)}px !important; letter-spacing: ${Math.round(1*S)}px !important; }
.slide-7 .num-text { font-size: ${Math.round(11*S)}px !important; }

/* SLIDE 8 — Big statement */
.slide-8 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-8 .top-line { font-size: ${Math.round(22*S)}px !important; margin-bottom: ${Math.round(6*S)}px !important; }
.slide-8 .bottom-line { font-size: ${Math.round(24*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-8 .divider { width: ${Math.round(40*S)}px !important; height: ${Math.round(2*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-8 .body-text { font-size: ${Math.round(11.5*S)}px !important; }

/* SLIDE 9 — The drop */
.slide-9 .tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; }
.slide-9 .key-text { font-size: ${Math.round(24*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-9 .key-divider { width: ${Math.round(48*S)}px !important; height: ${Math.round(2*S)}px !important; margin-bottom: ${Math.round(22*S)}px !important; }
.slide-9 .key-body { font-size: ${Math.round(11.5*S)}px !important; }

/* SLIDE 10 — CTA */
.slide-10::after { inset: ${Math.round(8*S)}px !important; border-width: ${Math.round(1*S)}px !important; }
.slide-10 .cta-tag { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(20*S)}px !important; }
.slide-10 .cta-quote { font-size: ${Math.round(24*S)}px !important; margin-bottom: ${Math.round(14*S)}px !important; max-width: ${Math.round(300*S)}px !important; }
.slide-10 .cta-sub { font-size: ${Math.round(11.5*S)}px !important; margin-bottom: ${Math.round(32*S)}px !important; max-width: ${Math.round(280*S)}px !important; }
.slide-10 .cta-line { width: ${Math.round(40*S)}px !important; height: ${Math.round(1.5*S)}px !important; margin-bottom: ${Math.round(24*S)}px !important; }
.slide-10 .cta-church { font-size: ${Math.round(9*S)}px !important; letter-spacing: ${Math.round(5*S)}px !important; margin-bottom: ${Math.round(8*S)}px !important; }
.slide-10 .cta-details { font-size: ${Math.round(11*S)}px !important; }

/* === CUSTOM OVERRIDES === */
/* Add overrides here for any custom CSS classes you added to the source HTML. */
/* Example: .slide-3 .my-custom-class { font-size: ${Math.round(15*S)}px !important; } */

</style>
</head>
<body><div class="slides-grid">${slideHtml}</div></body></html>`;
}

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    protocolTimeout: 60000,
    args: ['--no-sandbox', '--disable-gpu'],
  });

  console.log(`Exporting 10 slides at ${W}x${H}...`);

  for (let i = 0; i < 10; i++) {
    const slideNum = String(i + 1).padStart(2, '0');
    const tmpHtmlPath = path.join(tmpDir, `slide-${slideNum}.html`);
    const outputPath = path.join(outputDir, `slide-${slideNum}.png`);

    fs.writeFileSync(tmpHtmlPath, makeSingleSlideHtml(i));

    const page = await browser.newPage();
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
    await page.goto(`file://${tmpHtmlPath}`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 2000));

    await page.screenshot({
      path: outputPath,
      clip: { x: 0, y: 0, width: W, height: H },
    });

    await page.close();
    fs.unlinkSync(tmpHtmlPath);
    console.log(`  ✓ slide-${slideNum}.png`);
  }

  fs.rmSync(tmpDir, { recursive: true });
  await browser.close();
  console.log(`\nDone! 10 slides → ${outputDir}`);
})();
