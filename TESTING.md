# TESTING.md — DUOMI (LEM313 Assignment 2)

How the website was tested, what was automated, and the checklist used for
the visual pass. **No test result below is claimed without actually running
it.**

---

## 1. Automated test suite (performed — 64 tests, all passing)

Framework: **Vitest + Testing Library + jsdom**. Run with:

```bash
npm run test
```

| File | Covers |
| ---- | ------ |
| `src/__tests__/recommendations.test.ts` | The entire rule-based matcher: every key scenario, the special self-cleaning/budget rule, over-budget flagging, alternative picks, the matched-answer table, incomplete-answer error. |
| `src/__tests__/products-data.test.ts` | Data consistency: exact prices (RM499 / RM999 / RM1,999), required comparison categories, per-model feature sets, price formatting; plus the pure search/filter logic (keyword, price bands, AND-combined feature filters, empty result). |
| `src/__tests__/cart.test.tsx` | Cart state: add, quantity stacking, 10-item cap, set/remove/clear, Ringgit subtotals, LocalStorage persistence across remounts, corrupted/unknown saved entries ignored. |
| `src/__tests__/compare-page.test.tsx` | Full questionnaire flow: disabled button until complete, live progress, special rule result (ULTRA flagged over budget + PRO alternative), LITE recommendation, comparison-table highlight, “Start over” reset. |
| `src/__tests__/products-page.test.tsx` | Search bar, price filter, feature filter, empty state and reset button. |
| `src/__tests__/support-page.test.tsx` | FAQ accordion (12 items), one-open-at-a-time, ARIA states, honest warranty copy. |
| `src/__tests__/contact-form.test.tsx` | Validation (empty form, invalid email, short message), success confirmation, reset, accessible labels. |
| `src/__tests__/navigation.test.tsx` | All seven nav pages render their headings, the 404 page, and the full shopping flow: add to cart from a card → badge updates → drawer → quantity +/− → remove → simulated checkout with validation → demo order confirmation → cart cleared. |

## 2. Build verification (performed)

```bash
npm run build     # tsc -b && vite build — passes with zero errors
```

Verified in the built output:

- `dist/index.html` references only **relative** paths (`./assets/…`,
  `./images/logo.svg`), required for GitHub Pages sub-path hosting.
- All image assets are copied to `dist/images/`.
- The production bundle is served with `npm run preview` and returns
  HTTP 200 for `/`, the JS/CSS bundles and every image.

## 3. Asset & link checks (performed)

- Every `./images/…` reference in `src/` exists in `public/images/`
  (checked by script; zero missing files).
- All 11 SVG assets are well-formed (start/end root tags verified).
- All seven routes render their real pages (covered by the navigation test);
  unknown routes land on the 404 page.
- The two Wikimedia photos carry on-page attribution with licence links
  (Support page captions + About page credits).

## 4. Visual pass with real Chromium (performed)

The production build is opened in **headless Chromium via Playwright** at two
viewports — desktop 1280×800 and mobile 390×844 — and every route is visited.
The script (`scripts/visual-check.mjs`, run with `npm run screenshots`) fails
on any issue and produces `screenshots/visual-check-report.json`.

Audited on every page at both viewports (result: **zero issues**):

- no console errors, uncaught page errors, failed requests or HTTP ≥ 400,
- no horizontal overflow (page fits the viewport at 1280 px and 390 px),
- every loaded image is intact and every image has alt text,
- exactly one `<h1>` per page,
- every form control has an accessible label,
- mobile touch targets meet the 24 px minimum (WCAG 2.2 AA),
- captures screenshots of all seven pages at both sizes, plus the
  recommendation result panel, the open cart drawer and the open mobile
  menu (output in `screenshots/`).

The audit found and fixed three real issues during development: the desktop
navbar overflowed at 1280 px (links tightened), and several inline text links
were below the 24 px touch target (padding added).

**Safari / WebKit pass.** `npm run screenshots:webkit` runs the same audit in
Playwright's WebKit engine (the Safari rendering engine). It caught a real
layout bug: product images were sized with `height: 100%` inside a CSS grid
box, which browsers ignore for auto-sized rows — the tall ULTRA product image
overflowed its card and overlapped the text (reported by a user on Safari).
All media boxes now use absolutely-positioned images inside fixed-height
frames; measured image overflow is 0 px in both Chromium and WebKit.

The GitHub Actions deployment was also run on the real repository and the
published Pages URL was verified (HTTP 200 for the page and its assets).

## 5. Accessibility audits (performed — WCAG 2.1 / 2.2 AA)

Two dedicated scripts check the course's accessibility requirements. Both run
against the production build in real Chromium on all seven pages, desktop
(1280×800) and mobile (390×844), plus the interaction states (recommendation
result, product modal, cart drawer, checkout, contact errors, mobile menu).

### 5a. Colour contrast — `pnpm run audit:contrast`

`scripts/contrast-audit.mjs` computes the real contrast ratio of **every
visible text element** (walking ancestor backgrounds and gradient layers).
Result after fixes: **0 failures** (normal text ≥ 4.5:1, large text ≥ 3:1).

The audit initially found 23 real shortfalls, all fixed by darkening the
text-colour tokens (recorded for the report):

| Problem found | Before | After |
| --- | --- | --- |
| Muted grey text (taglines, hints, counts) on white / light grey | 4.46 / 4.22 | 5.30 / 5.01 |
| Blue small text (kickers, FAQ categories, chips) on light blue | 4.00 – 4.39 | 4.75 – 5.20 |
| Orange small text (Simulated example chip, budget warning) on pale orange | 3.14 | 5.16 |
| Orange slogan on hero background | 3.02 | 4.85 |
| Star decorations / "not included" dash | 1.95 – 2.15 | 5.3+ (inherit / muted) |
| White initials on member avatar gradient | 3.63 | 7.75 |

### 5b. axe-core — `pnpm run audit:axe`

`scripts/axe-audit.mjs` runs the axe-core engine with the WCAG 2.0/2.1/2.2
A + AA rule tags. Result: **0 violations**.

Fixed from the axe findings:

- **WCAG 2.5.3 Label in Name** — footer logo link and reviews buttons had
  aria-labels that did not contain their visible text; corrected/removed.
- **aria-prohibited-attr** — the photo strip had an `aria-label` on a plain
  div; now `role="group"`. The comparison-table "—" cells previously carried
  `aria-label` on a span; they now read "Not included" to screen readers via
  visually-hidden text while still showing "—" visually.

axe's only "incomplete" items are colour-contrast checks on gradient
backgrounds, which the contrast audit above evaluates directly (0 failures).

Content is never conveyed by colour alone: the recommended model carries the
text label "Best Match for You", the budget warning reads "Above your budget",
feature cells say "Included" / "Not included", active navigation uses
`aria-current`, and inline links in paragraphs are underlined.

## 6. Remaining manual checks (for the team — not yet performed)

Marked honestly so nothing is overclaimed:

- [ ] Test on a physical phone and tablet (touch targets, real fonts).
- [ ] Test in Safari/Firefox (the site was verified in Chromium).
- [ ] Full screen-reader walkthrough (NVDA/VoiceOver).
- [ ] Keyboard-only pass on a real browser (the automated tests cover
      ARIA states and the interactions; a human pass is still worthwhile).

## 7. Known limitations (by design)

- The checkout and contact form do not contact a backend — they are clearly
  labelled demonstrations and never request payment details.
- Reviews, ratings and the warranty section are simulated and labelled.
- The site intentionally invents no extra technical specifications, company
  contact details or official policies.
