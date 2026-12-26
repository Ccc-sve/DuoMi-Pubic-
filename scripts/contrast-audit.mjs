// WCAG AA contrast audit for the DUOMI site.
// Loads every page (plus key interaction states) in Chromium, computes the
// real text/background contrast ratio for every visible text element and
// reports anything below WCAG AA (4.5:1 normal text, 3:1 large text).
//
// Usage: pnpm run preview (in another terminal), then: node scripts/contrast-audit.mjs
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const ROUTES = ['/', '/products', '/compare', '/technology', '/reviews', '/support', '/about'];

const AUDIT = () => {
  // --- colour helpers (in page context) ---
  const parse = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(',').map((x) => parseFloat(x));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const ratio = (a, b) => {
    const la = lum(a);
    const lb = lum(b);
    const hi = Math.max(la, lb);
    const lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  };
  const blend = (fg, bg) => ({
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  });

  // Split a computed background-image into gradient layers and extract the
  // colour tokens of each layer (top-level commas separate layers).
  const parseLayers = (bi) => {
    const layers = [];
    let depth = 0;
    let cur = '';
    for (const ch of bi) {
      if (ch === '(') depth += 1;
      if (ch === ')') depth -= 1;
      if (ch === ',' && depth === 0) {
        layers.push(cur);
        cur = '';
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) layers.push(cur);
    return layers
      .map((layer) => (layer.match(/rgba?\([^)]+\)/g) || []).map(parse).filter(Boolean))
      .filter((tokens) => tokens.length > 0);
  };

  // Candidate backgrounds for an element: composite the nearest gradient
  // layers bottom-to-top over the solid base colour beneath them, producing
  // every colour the text could actually sit on.
  const backgrounds = (el) => {
    const solids = [];
    let gradientLayers = null;
    let node = el;
    while (node && node !== document.documentElement) {
      const cs = getComputedStyle(node);
      if (!gradientLayers && cs.backgroundImage && cs.backgroundImage.includes('gradient')) {
        gradientLayers = parseLayers(cs.backgroundImage);
      }
      const bg = parse(cs.backgroundColor);
      if (bg && bg.a > 0) solids.push(bg);
      if (solids.length > 0 && solids[solids.length - 1].a >= 1) break;
      node = node.parentElement;
    }
    let base = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = solids.length - 1; i >= 0; i -= 1) base = blend(solids[i], base);
    if (!gradientLayers) return [base];

    let candidates = [base];
    for (let li = gradientLayers.length - 1; li >= 0; li -= 1) {
      const next = [];
      for (const token of gradientLayers[li]) {
        for (const cand of candidates) next.push(blend(token, cand));
      }
      const dedup = new Map();
      for (const c of next) dedup.set(`${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`, c);
      candidates = [...dedup.values()];
    }
    return candidates;
  };

  const results = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH', 'CIRCLE', 'RECT'].includes(el.tagName)) continue;
    // collect direct text nodes only
    let text = '';
    for (const child of el.childNodes) {
      if (child.nodeType === 3) text += child.textContent;
    }
    text = text.replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;

    const fgRaw = parse(cs.color);
    if (!fgRaw) continue;
    const bgCandidates = backgrounds(el);
    const fg = blend(fgRaw, bgCandidates[0]);

    let worst = Infinity;
    let worstBg = bgCandidates[0];
    for (const bg of bgCandidates) {
      const r = ratio(fg, bg);
      if (r < worst) {
        worst = r;
        worstBg = bg;
      }
    }

    const fontSize = parseFloat(cs.fontSize);
    const fontWeight = parseInt(cs.fontWeight, 10) || 400;
    const isLarge = fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700);
    const threshold = isLarge ? 3 : 4.5;
    if (worst < threshold) {
      const cls = typeof el.className === 'string' ? el.className.split(' ').slice(0, 2).join('.') : '';
      const key = `${el.tagName}.${cls}|${cs.color}|${worstBg.r},${worstBg.g},${worstBg.b}|${Math.round(fontSize)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      results.push({
        el: `${el.tagName.toLowerCase()}${cls ? '.' + cls : ''}`,
        text: text.slice(0, 48),
        ratio: Math.round(worst * 100) / 100,
        need: threshold,
        fontSize: Math.round(fontSize),
        weight: fontWeight,
        color: cs.color,
        bg: `rgb(${Math.round(worstBg.r)}, ${Math.round(worstBg.g)}, ${Math.round(worstBg.b)})`,
      });
    }
  }
  return results;
};

const browser = await chromium.launch();
const all = [];

async function auditState(page, label) {
  const failures = await page.evaluate(AUDIT);
  for (const f of failures) all.push({ state: label, ...f });
}

for (const viewport of [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });

  for (const route of ROUTES) {
    await page.evaluate((h) => { window.location.hash = h; }, '#' + route);
    await page.waitForTimeout(600);
    await auditState(page, `${viewport.name} ${route}`);
  }

  if (viewport.name === 'desktop') {
    // compare result state (over-budget special rule)
    await page.evaluate(() => { window.location.hash = '#/compare'; });
    await page.waitForTimeout(600);
    for (const opt of ['Below RM500', 'Every day', 'Small', 'Basic cleaning', 'Yes']) {
      await page.getByRole('radio', { name: opt }).click();
      await page.waitForTimeout(120);
    }
    await page.getByRole('button', { name: 'Get my recommendation' }).click();
    await page.waitForTimeout(900);
    await auditState(page, 'desktop compare result');

    // product detail page
    await page.evaluate(() => { window.location.hash = '#/products'; });
    await page.waitForTimeout(600);
    await page.getByRole('link', { name: 'View Details' }).first().click();
    await page.waitForTimeout(500);
    await auditState(page, 'desktop product detail');
    await page.evaluate(() => { window.location.hash = '#/products'; });
    await page.waitForTimeout(600);

    // cart drawer with item + checkout phase
    await page.getByRole('button', { name: /Add to Cart/i }).first().click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Open shopping cart/i }).click();
    await page.waitForTimeout(500);
    await auditState(page, 'desktop cart drawer');
    await page.getByRole('button', { name: /Checkout/ }).click();
    await page.waitForTimeout(400);
    await auditState(page, 'desktop checkout');
    await page.getByRole('button', { name: 'Close cart' }).click();
    await page.waitForTimeout(300);

    // contact form errors state
    await page.evaluate(() => { window.location.hash = '#/about'; });
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: /Send message/ }).click();
    await page.waitForTimeout(300);
    await auditState(page, 'desktop contact errors');
  }

  if (viewport.name === 'mobile') {
    await page.evaluate(() => { window.location.hash = '#/'; });
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(400);
    await auditState(page, 'mobile menu open');
  }

  await context.close();
}

await browser.close();

// de-duplicate across states but keep the list of states
const merged = new Map();
for (const f of all) {
  const key = `${f.el}|${f.color}|${f.bg}|${f.fontSize}`;
  if (!merged.has(key)) merged.set(key, { ...f, states: [f.state] });
  else merged.get(key).states.push(f.state);
}
const list = [...merged.values()];
console.log(JSON.stringify({ total: list.length, failures: list }, null, 2));
if (list.length > 0) process.exitCode = 1;

