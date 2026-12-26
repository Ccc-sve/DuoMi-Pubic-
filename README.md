# DUOMI — Smart Cleaning, Better Living.

A complete, responsive multi-page e-commerce website for **DUOMI**, a fictional robot
vacuum cleaner brand created for the **LEM313 Assignment 2 Website Project (Group 16)**.

The site is a fully working simulated store: product search and filtering, a transparent
rule-based Smart Model Matching questionnaire, side-by-side model comparison, a persistent
shopping cart (LocalStorage), a simulated checkout, an interactive FAQ and a validated
contact form. It is built with **React + TypeScript + Vite** and deploys to **GitHub Pages**.

> **Honesty note:** DUOMI is fictional. Prices, ratings and reviews are simulated and
> labelled as such. No real orders are taken, no payments are processed, and no real
> warranty exists. The checkout and contact forms are front-end demonstrations.

---

## 1. Install dependencies

Requires **Node.js 18 or newer** (and npm or pnpm).

```bash
npm install        # with npm
# or
pnpm install       # with pnpm
```

> The repository's GitHub Actions workflow and lockfile use **pnpm**.
> If you prefer npm, delete `pnpm-lock.yaml`, commit your generated `package-lock.json`,
> and change the workflow's install step to `npm ci`.

## 2. Run the website locally

```bash
npm run dev        # start the Vite dev server (usually http://localhost:5173)
```

Open the printed URL in your browser. The site uses `HashRouter`, so all navigation
(including page refreshes) works in the dev server and on any static host.

## 3. Build the production version

```bash
npm run build      # type-checks with tsc and builds to dist/
npm run preview    # serve the production build locally to check it
```

The build output lands in `dist/`. `vite.config.ts` sets `base: './'`, so every asset
reference is **relative** — the site works from any sub-path, which is what GitHub Pages
project URLs need.

## 4. Run the tests

```bash
npm run test       # vitest: 64 tests (recommendation rules, cart, filters, pages, forms)
```

### Visual pass (optional but recommended)

A Playwright script opens the production build in headless Chromium at desktop
(1280×800) and mobile (390×844) sizes, visits every page, captures screenshots
and audits layout (horizontal overflow, broken images, missing labels, heading
structure, touch-target sizes, console/network errors):

```bash
pnpm exec playwright install chromium   # one-time browser download
npm run build
npm run preview                         # keep running in another terminal
npm run screenshots                     # → screenshots/ + visual-check-report.json
npm run audit:contrast                  # WCAG AA contrast for every visible text element
npm run audit:axe                       # axe-core WCAG 2.1/2.2 A+AA audit
```

Test details and results are documented in [`TESTING.md`](./TESTING.md).

## 5. Enable GitHub Pages

1. Push the project to a GitHub repository (`main` branch).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. (Optional) On the same page you can check the "Enforce HTTPS" box.

The included workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
installs dependencies, runs the tests, builds the site, uploads `dist/` and deploys it.
Every push to `main` (and every manual "Run workflow") redeploys automatically.

## 6. Access the published website

For a repository named `duomi` under user `username`, the site is published at:

```
https://username.github.io/duomi/
```

You can find the exact URL at **Settings → Pages** after the first deployment.
Because the router is hash-based, URLs look like
`https://username.github.io/duomi/#/compare` — each page has a shareable link.

---

## Project structure

```
duomi/
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── public/images/                 # product art, tech diagrams, photos, logo, fallback
├── src/
│   ├── components/                # Navbar, Footer, ProductCard, ProductModal, Cart,
│   │                              # ComparisonTable, RecommendationForm/Result,
│   │                              # FAQAccordion, Rating, Icons, Logo, Img …
│   ├── context/CartContext.tsx    # cart state + LocalStorage persistence
│   ├── data/                      # products.ts, recommendations.ts, faqs.ts,
│   │                              # reviews.ts, technology.ts
│   ├── pages/                     # Home, Products, CompareModels, SmartTechnology,
│   │                              # Reviews, Support, AboutContact, NotFound
│   ├── styles/global.css          # design system (navy/white/light-blue + orange)
│   ├── utils/filterProducts.ts    # pure search/filter logic
│   ├── __tests__/                 # vitest suite
│   └── App.tsx, main.tsx
├── README.md / PROJECT_NOTES.md / TESTING.md
├── package.json, vite.config.ts, tsconfig.json
└── pnpm-workspace.yaml, pnpm-lock.yaml
```

## Tech choices

| Concern        | Choice                                             |
| -------------- | -------------------------------------------------- |
| UI             | React 18 + TypeScript                              |
| Routing        | React Router 6, **HashRouter** (static-host friendly) |
| Styling        | Hand-written CSS3 design system (no UI framework)  |
| State          | React Context + useReducer, LocalStorage cart      |
| Tests          | Vitest + Testing Library + jsdom                    |
| Build/deploy   | Vite 5, GitHub Actions → GitHub Pages              |
| Imagery        | Original SVG artwork + two CC-licensed photos (credited) |

## Accessibility & quality

- Semantic landmarks (`header`, `nav`, `main`, `footer`, `aside`), skip link,
  logical heading hierarchy, labelled forms with inline error messages.
- Keyboard-friendly: visible focus rings, Esc-to-close dialogs, ARIA states on the
  FAQ accordion and cart drawer, live regions for cart and filter announcements.
- `prefers-reduced-motion` support and colour combinations chosen for contrast
  (dark text on orange buttons, light text on navy backgrounds).

## Credits

- All product illustrations, the logo, the hero and technology diagrams are
  **original vector artwork** created for this project.
- Two photos on the Support page are from Wikimedia Commons:
  “Robot vacuum in charge dock” by Kai Hendry (CC BY 2.0) and “Roomba 805 underside”
  by Piperpet (CC BY-SA 4.0). Attribution is shown on-page and in
  [`PROJECT_NOTES.md`](./PROJECT_NOTES.md).
- This is a coursework project for LEM313. DUOMI is not a real company.
