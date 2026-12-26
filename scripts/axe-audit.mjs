// Full accessibility audit with axe-core (WCAG 2.0/2.1/2.2 A + AA rules).
// Runs against the production preview on every page and key interaction state.
//
// Usage: pnpm run preview (in another terminal), then: node scripts/axe-audit.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const ROUTES = ['/', '/products', '/compare', '/technology', '/reviews', '/support', '/about'];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const browser = await chromium.launch();
const violations = [];
const incomplete = [];

async function runAxe(page, label) {
  await page.evaluate(axeSource);
  const result = await page.evaluate(async (tags) => {
    const r = await window.axe.run(document, {
      runOnly: { type: 'tag', values: tags },
      resultTypes: ['violations', 'incomplete'],
    });
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
      })),
      incomplete: r.incomplete.map((v) => ({
        id: v.id,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
      })),
    };
  }, TAGS);
  for (const v of result.violations) violations.push({ state: label, ...v });
  for (const i of result.incomplete) incomplete.push({ state: label, ...i });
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
    await runAxe(page, `${viewport.name} ${route}`);
  }

  if (viewport.name === 'desktop') {
    // compare result
    await page.evaluate(() => { window.location.hash = '#/compare'; });
    await page.waitForTimeout(600);
    for (const opt of ['Below RM500', 'Every day', 'Small', 'Basic cleaning', 'Yes']) {
      await page.getByRole('radio', { name: opt }).click();
      await page.waitForTimeout(100);
    }
    await page.getByRole('button', { name: 'Get my recommendation' }).click();
    await page.waitForTimeout(900);
    await runAxe(page, 'desktop compare result');

    // product detail page
    await page.evaluate(() => { window.location.hash = '#/products'; });
    await page.waitForTimeout(600);
    await page.getByRole('link', { name: 'View Details' }).first().click();
    await page.waitForTimeout(500);
    await runAxe(page, 'desktop product detail');
    await page.evaluate(() => { window.location.hash = '#/products'; });
    await page.waitForTimeout(600);

    // cart drawer + checkout
    await page.getByRole('button', { name: /Add to Cart/i }).first().click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Open shopping cart/i }).click();
    await page.waitForTimeout(500);
    await runAxe(page, 'desktop cart drawer');
    await page.getByRole('button', { name: /Checkout/ }).click();
    await page.waitForTimeout(400);
    await runAxe(page, 'desktop checkout');
    await page.getByRole('button', { name: 'Close cart' }).click();
    await page.waitForTimeout(300);

    // contact form errors
    await page.evaluate(() => { window.location.hash = '#/about'; });
    await page.waitForTimeout(600);
    await page.getByRole('button', { name: /Send message/ }).click();
    await page.waitForTimeout(300);
    await runAxe(page, 'desktop contact errors');
  }

  if (viewport.name === 'mobile') {
    await page.evaluate(() => { window.location.hash = '#/'; });
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(400);
    await runAxe(page, 'mobile menu open');
  }

  await context.close();
}

await browser.close();

// merge identical violations across states
const merged = new Map();
for (const v of violations) {
  const key = `${v.id}|${v.targets.join(',')}`;
  if (!merged.has(key)) merged.set(key, { ...v, states: [v.state] });
  else merged.get(key).states.push(v.state);
}
const list = [...merged.values()];
const incompleteSummary = [...new Set(incomplete.map((i) => `${i.id} (${i.targets.join('; ')})`))];

console.log(JSON.stringify({ violations: list.length, details: list, incompleteRuleIds: incompleteSummary }, null, 2));
if (list.length > 0) process.exitCode = 1;

