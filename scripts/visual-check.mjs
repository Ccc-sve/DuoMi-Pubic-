// Visual verification pass for the DUOMI site.
//
// Opens the production build in headless Chromium at desktop and mobile
// sizes, walks every route, captures screenshots, and fails if it sees
// console errors, page errors, failed requests or HTTP >= 400 responses.
//
// Prerequisite: the production build must be running locally, e.g.
//   pnpm run build
//   pnpm run preview        (defaults to http://localhost:4173)
//   pnpm run screenshots
//
// Output: screenshots/*.png and screenshots/visual-check-report.json

import { chromium, webkit } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'screenshots');

const ROUTES = ['/', '/products', '/compare', '/technology', '/reviews', '/support', '/about'];
const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
];

const errors = [];
const auditIssues = [];
const shots = [];

const USE_WEBKIT = process.argv.includes('--webkit');
const ENGINE = USE_WEBKIT ? 'webkit' : 'chromium';
const PREFIX = USE_WEBKIT ? 'webkit-' : '';

const browser = await (USE_WEBKIT ? webkit : chromium).launch();

for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
  });
  const page = await context.newPage();

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(`[${viewport.name}] console error: ${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    errors.push(`[${viewport.name}] page error: ${err.message}`);
  });
  page.on('requestfailed', (req) => {
    errors.push(`[${viewport.name}] request failed: ${req.url()} (${req.failure()?.errorText})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) {
      errors.push(`[${viewport.name}] HTTP ${res.status()}: ${res.url()}`);
    }
  });

  await page.goto(BASE, { waitUntil: 'networkidle' });

  const audit = async (route) => {
    await page.evaluate((hash) => {
      window.location.hash = hash;
    }, route);
    await page.waitForTimeout(550);
    return page.evaluate(() => {
      const problems = [];
      const doc = document.documentElement;

      // 1. No page-level horizontal overflow (content wider than the viewport).
      if (doc.scrollWidth > window.innerWidth + 2) {
        problems.push(
          `horizontal overflow: page is ${doc.scrollWidth}px wide in a ${window.innerWidth}px viewport`
        );
      }

      // 2. Every image that finished loading must be intact (no broken images).
      for (const img of document.querySelectorAll('img')) {
        if (img.complete && img.naturalWidth === 0) {
          problems.push(`broken image: ${img.getAttribute('src')}`);
        }
        if (!img.getAttribute('alt')) {
          problems.push(`image missing alt: ${img.getAttribute('src')}`);
        }
      }

      // 3. Exactly one h1 per page (logical heading hierarchy).
      const h1s = document.querySelectorAll('h1');
      if (h1s.length !== 1) {
        problems.push(`expected exactly one h1, found ${h1s.length}`);
      }

      // 4. Form controls have accessible labels (explicit or wrapping label).
      for (const control of document.querySelectorAll('input, select, textarea')) {
        if (control.getAttribute('type') === 'hidden') continue;
        const ariaLabel =
          control.getAttribute('aria-label') || control.getAttribute('aria-labelledby');
        const forLabel = control.id
          ? document.querySelector(`label[for="${control.id}"]`)
          : null;
        const wrappingLabel = control.closest('label');
        if (!ariaLabel && !forLabel && !wrappingLabel) {
          problems.push(`unlabelled form control: ${control.id || control.name || control.tagName}`);
        }
      }

      // 5. Touch targets on small screens: interactive elements at least 24px
      //    tall (WCAG 2.2 AA minimum target size).
      if (window.innerWidth < 700) {
        for (const el of document.querySelectorAll('button, a, .qty button, .filter-option')) {
          if (el.querySelector('.logo')) continue; // brand link: the logo mark is the target
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0 && rect.height < 24) {
            problems.push(
              `small touch target (${Math.round(rect.height)}px): ${el.textContent.trim().slice(0, 40)}`
            );
          }
        }
      }

      return problems;
    });
  };

  const capture = async (route, suffix = '') => {
    await page.evaluate((hash) => {
      window.location.hash = hash;
    }, route);
    await page.waitForTimeout(550);
    const slug = route === '/' ? 'home' : route.slice(1).replace(/\//g, '-');
    const file = join(OUT_DIR, `${PREFIX}${viewport.name}-${slug}${suffix}.png`);
    await page.screenshot({ path: file });
    shots.push({ viewport: viewport.name, route, suffix, file });
  };

  for (const route of ROUTES) {
    const problems = await audit(route);
    for (const problem of problems) {
      auditIssues.push(`[${viewport.name}${route}] ${problem}`);
    }
    await capture(route);
  }

  // Desktop extras: recommendation result and cart drawer.
  if (viewport.name === 'desktop') {
    await page.evaluate(() => {
      window.location.hash = '#/compare';
    });
    await page.waitForTimeout(550);
    const answers = [
      ['What is your budget?', 'Below RM500'],
      ['How often will you use it?', 'Every day'],
      ['How large is your cleaning area?', 'Small'],
      ['What is your main need?', 'Basic cleaning'],
      ['Do you want self-cleaning features?', 'Yes'],
    ];
    for (const [, option] of answers) {
      await page.getByRole('radio', { name: option }).click();
    }
    await page.getByRole('button', { name: 'Get my recommendation' }).click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: join(OUT_DIR, PREFIX + 'desktop-compare-result.png') });
    shots.push({ viewport: 'desktop', route: '/compare', suffix: '-result' });

    // Cart drawer with an item.
    await page.evaluate(() => {
      window.location.hash = '#/products';
    });
    await page.waitForTimeout(550);
    await page.getByRole('button', { name: /Add to Cart/i }).first().click();
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: /Open shopping cart/i }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(OUT_DIR, PREFIX + 'desktop-cart.png') });
    shots.push({ viewport: 'desktop', route: '/products', suffix: '-cart' });
  }

  // Mobile extra: open the hamburger menu.
  if (viewport.name === 'mobile') {
    await page.evaluate(() => {
      window.location.hash = '#/';
    });
    await page.waitForTimeout(550);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: join(OUT_DIR, PREFIX + 'mobile-home-menu.png') });
    shots.push({ viewport: 'mobile', route: '/', suffix: '-menu' });
  }

  await context.close();
}

await browser.close();

mkdirSync(OUT_DIR, { recursive: true });
const allIssues = [...errors, ...auditIssues];
const report = {
  baseUrl: BASE,
  captured: shots.length,
  shots: shots.map((s) => ({ viewport: s.viewport, route: s.route + (s.suffix ?? ''), file: s.file })),
  errors,
  auditIssues,
};
writeFileSync(join(OUT_DIR, PREFIX ? 'visual-check-report-webkit.json' : 'visual-check-report.json'), JSON.stringify(report, null, 2));

console.log(JSON.stringify({ captured: shots.length, errors, auditIssues }, null, 2));
if (allIssues.length > 0) {
  process.exitCode = 1;
}

