# PROJECT_NOTES.md — DUOMI (LEM313 Assignment 2, Group 16)

Working notes for the team and anyone reviewing the project: what was built,
why the key decisions were made, and where to find the information that
supports the submission.

---

## 1. Project summary

**Brand:** DUOMI — *Smart Cleaning, Better Living.*
**Product category:** robot vacuum cleaner e-commerce website.
**Target market:** Malaysia · **Currency:** RM · **Language:** English.

| Model       | Price   | Positioning                                              |
| ----------- | ------- | -------------------------------------------------------- |
| DUOMI LITE  | RM499   | Basic cleaning + app control — the budget pick           |
| DUOMI PRO   | RM999   | LiDAR navigation + obstacle avoidance + app control      |
| DUOMI ULTRA | RM1,999 | AI + LiDAR, AI avoidance, auto dust collection & mop cleaning |

Prices and feature lists appear in **one source of truth**
([`src/data/products.ts`](src/data/products.ts)) and are reused on every page,
in the comparison table and inside the recommendation engine, so the
information can never drift apart.

## 2. Audience & content decisions (from the proposal PDF)

The proposal (`Learn more.pdf`, Group 16) defines:

- **Primary audience:** working adults and homeowners with busy schedules who
  want convenient, affordable options.
- **Secondary audience:** existing owners and smart-home enthusiasts seeking
  specifications and maintenance guides.

That shaped the site directly:

- Every product card states price and real-world benefit, not raw specs.
- **Smart Technology** explains each technology in beginner-friendly language
  with a "why it matters to you" list and the models that include it.
- **Support** carries a step-by-step user guide, an FAQ and maintenance advice
  aimed at first-time owners.
- The tone across all copy is warm and human — no fake urgency, no jargon.

## 3. The key feature: Smart Model Matching (Compare Models page)

The questionnaire has the five questions from the brief (budget, frequency,
cleaning area, main need, self-cleaning). The result panel shows:

1. the recommended model with its image, price and **why** it matches,
2. its main features,
3. an alternative recommendation with its own reasoning,
4. a budget warning whenever the best feature match exceeds the stated budget.

The engine ([`src/data/recommendations.ts`](src/data/recommendations.ts)) is
**transparent and rule-based — not AI**, and the page says so in three places:

- the result panel carries the chip “Rule-based matcher — not AI”,
- a “How your answers matched” table shows each answer and which model it
  favoured,
- the “How Smart Model Matching works” section publishes the scoring rules.

**Scoring rules (also in the code):**

| Answer                 | LITE | PRO | ULTRA | Reasoning                                        |
| ---------------------- | ---- | --- | ----- | ------------------------------------------------ |
| Budget below RM500     | +3   | −1  | −2    | only the LITE fits                                |
| Budget RM500–RM1,000   | +2   | +3  | −1    | PRO fits exactly                                 |
| Budget above RM1,000   | +1   | +2  | +3    | every model fits; flagship rewarded              |
| Occasionally           | +2   | +1  | 0     | light use, light features                        |
| Several times a week   | +1   | +2  | +1    | efficient routes matter                          |
| Every day              | 0    | +1  | +2    | daily dust → self-emptying pays off              |
| Small area             | +2   | +1  | 0     | compact homes, compact robot                     |
| Medium area            | +1   | +2  | +1    | mapping shines in mid-size homes                 |
| Large area             | 0    | +1  | +2    | big homes benefit from automation                |
| Basic cleaning         | +3   | 0   | 0     | LITE is purpose-built for this                   |
| Smarter navigation     | 0    | +3  | +1    | PRO is the navigation specialist                 |
| Full automatic cleaning| 0    | +1  | +3    | only the ULTRA does this                         |
| Self-cleaning: yes     | 0    | 0   | +3    | only the ULTRA offers it                         |
| Self-cleaning: no      | +1   | 0   | 0     | you are not paying for unused features           |

Ties break on: main-need match → self-clean request → budget fit → most
features → lowest price.

**Special rule (per the brief):** if the user asks for self-cleaning on a
budget below RM1,000, the ULTRA is recommended as the feature match with a
clear “above your budget” warning, and the PRO is offered as the more
affordable alternative. The same honesty rule applies whenever the best
feature match exceeds the stated budget: the in-budget model is offered as the
alternative.

## 4. Simulated content & honesty rules

The brief forbids inventing genuine testimonials, contact details, warranty
policies or extra specifications. The site follows that strictly:

- **Reviews** ([`src/data/reviews.ts`](src/data/reviews.ts)): six clearly
  fictional reviews, each labelled “Simulated example”. A banner on the
  Reviews page and a note on the Home page state that no review is genuine.
  Product star ratings are labelled “illustrative” and are averages of the
  simulated reviews.
- **Warranty** (Support page): explicitly states that DUOMI is fictional and
  no official warranty exists; the section explains what warranty information
  typically covers for educational purposes.
- **Contact details:** the site invents **no** address, phone number or email.
  The contact form is labelled a front-end demonstration that sends nothing.
- **Checkout:** the cart drawer runs a simulated checkout (delivery details +
  order confirmation). It collects no payment information, and the UI says so.
- **Specifications:** the only technical claims used are the features from the
  brief. No suction figures, battery times or warranty periods are invented.
- **No decorative buttons:** every button performs a real, testable action.

## 5. Deployment & tooling

- Vite `base: './'` → relative asset paths, so the site works from
  `https://<user>.github.io/<repo>/`.
- `HashRouter` → every page has a working deep link on static hosting
  (`/#/compare`, `/#/support` …). In-page anchors use `state.scrollTo`
  instead of URL hashes, because the hash is reserved for routing.
- `.github/workflows/deploy.yml` → pnpm install → `pnpm run test` →
  `pnpm run build` → upload `dist/` → GitHub Pages.
- Cart persists in `localStorage` under `duomi-cart-v1` (corrupt or outdated
  entries are ignored safely). The last Smart Model Matching result persists
  under `duomi-recommendation-v1`.

## 6. Image & asset credits

| Asset                        | Source                                                          | Licence            |
| ---------------------------- | --------------------------------------------------------------- | ------------------ |
| Logo, product renders, hero, all technology diagrams | Original vector artwork created for this project | Own work — free to use |
| `photo-dock.jpg` (Support page) | “Robot vacuum in charge dock” by [Kai Hendry](https://www.flickr.com/people/16105436@N00), via Wikimedia Commons | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `photo-underside.jpg` (Support page) | “Roomba 805 underside” by [Piperpet](https://commons.wikimedia.org/wiki/User:Piperpet), via Wikimedia Commons | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Attribution is also shown on-page (Support page captions and the About page
credits section). Every `<img>` uses a branded SVG fallback via the `Img`
component, so a missing file never shows a broken-image icon.

## 7. References (from the proposal PDF)

- Baymard Institute. (n.d.). *E-commerce product lists & filtering UX.* https://baymard.com/research/ecommerce-product-lists
- Crowley, M. (2024, August 22). *Product list UX 2025: 8 common pitfalls & best practices.* Baymard Institute. https://baymard.com/research-articles/current-state-product-list-and-filtering
- Dülek, B., Koçak, H., & Yaşar, M. E. (2025). Analyzing perceptions toward smart home devices through the UTAUT model: A study on robot vacuum users. *Bingöl Üniversitesi Sosyal Bilimler Enstitüsü Dergisi, (30),* 483–495. https://doi.org/10.29029/busbed.1689400
- Garett, R., Chiu, J., Zhang, L., & Young, S. D. (2016). A literature review: website design and user engagement. *Online Journal of Communication and Media Technologies, 6*(3), 1.
- Madiah, M., Ng, K. X., Tan, Y. W., Tan, Z. H., Chong, Z. T., & Chan, J. X. (2024). Wix for web development and the application of the waterfall model and project based learning for project completion: A case study. *Journal of Informatics and Web Engineering, 3*(2), 212. https://doi.org/10.33093/jiwe.2024.3.2.16
- Scott, E. (2022, September 20). *Use buttons or buttons plus an open text field for updating cart quantity (61% don't).* Baymard Institute. https://baymard.com/research-articles/auto-update-users-quantity-changes
- The need for Web Development Quality to Develop High-Quality Web Applications. (n.d.). *International Journal of Research and Innovation in Social Science.* https://rsisinternational.org/journals/ijriss/articles/the-need-for-web-development-quality-to-develop-high-quality-web-applications/
- Toronto Metropolitan University. (n.d.). *Development process.* https://www.torontomu.ca/web-support/getting-started/start-a-project/web-development-process/
- Wang, Y. (2021). Research on e-commerce platform of online shopping consumers. *Advances in Economics, Business and Management Research, 203.* https://doi.org/10.2991/assehr.k.211209.495
- Yu, Y., Fu, Q., Zhang, D., & Gu, Q. (2024). Understanding user experience with smart home products. *Journal of Computer Information Systems,* 1–23. https://doi.org/10.1080/08874417.2024.2408006

## 8. Team (Group 16)

| Member         | Student ID | Role                                       |
| -------------- | ---------- | ------------------------------------------ |
| ZHOU YAJING    | 23101934   | Project Coordinator & Website Structure    |
| MENG YICEN     | 23101769   | UI/UX Designer                             |
| CAO JINZHAO    | 23101635   | Product Researcher & Content Writer        |
| LIU RUOHAN     | 23101740   | Website Developer                          |
| WONG KIING SIE | 22303183   | Testing & Quality Reviewer                 |
