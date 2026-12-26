import type { ProductId } from '../types';
import { formatRM, getProduct } from './products';

/**
 * Smart Model Matching — a transparent, rule-based recommendation engine.
 *
 * How it works (no AI, and we say so in the UI):
 *  1. Each of the five answers adds points to the models it suits.
 *  2. The model with the highest score is recommended.
 *  3. If the best-scoring model exceeds the user's budget, we still show it
 *     as the feature match but clearly flag that it is over budget, and we
 *     offer the best in-budget model as the alternative.
 *  4. Special rule: if the user asks for self-cleaning on a limited budget,
 *     the ULTRA is the only model that offers it, so it is recommended as
 *     the feature match (with a clear budget warning) and the PRO is offered
 *     as the more affordable alternative.
 *
 * The scoring tables are exported below so the behaviour is fully testable.
 */

export type QuestionId = 'budget' | 'frequency' | 'area' | 'need' | 'selfClean';
export type Answers = Record<QuestionId, string>;

export interface QuestionOption {
  value: string;
  label: string;
}

export interface Question {
  id: QuestionId;
  question: string;
  hint: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: 'budget',
    question: 'What is your budget?',
    hint: 'Pick the range that feels comfortable for you.',
    options: [
      { value: 'below500', label: 'Below RM500' },
      { value: 'mid', label: 'RM500 – RM1,000' },
      { value: 'above1000', label: 'Above RM1,000' },
    ],
  },
  {
    id: 'frequency',
    question: 'How often will you use it?',
    hint: 'Be honest — cleaning habits shape the right model.',
    options: [
      { value: 'occasionally', label: 'Occasionally' },
      { value: 'weekly', label: 'Several times a week' },
      { value: 'daily', label: 'Every day' },
    ],
  },
  {
    id: 'area',
    question: 'How large is your cleaning area?',
    hint: 'Roughly the total floor space you want cleaned.',
    options: [
      { value: 'small', label: 'Small' },
      { value: 'medium', label: 'Medium' },
      { value: 'large', label: 'Large' },
    ],
  },
  {
    id: 'need',
    question: 'What is your main need?',
    hint: 'If you had to pick one thing, what matters most?',
    options: [
      { value: 'basic', label: 'Basic cleaning' },
      { value: 'navigation', label: 'Smarter navigation' },
      { value: 'fullAuto', label: 'Full automatic cleaning' },
    ],
  },
  {
    id: 'selfClean',
    question: 'Do you want self-cleaning features?',
    hint: 'Automatic dust collection and mop cleaning (ULTRA only).',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
  },
];

/* Scoring tables: each row is [LITE, PRO, ULTRA] points. */

export const BUDGET_SCORES: Record<string, [number, number, number]> = {
  below500: [3, -1, -2],
  mid: [2, 3, -1],
  above1000: [1, 2, 3],
};

export const FREQUENCY_SCORES: Record<string, [number, number, number]> = {
  occasionally: [2, 1, 0],
  weekly: [1, 2, 1],
  daily: [0, 1, 2],
};

export const AREA_SCORES: Record<string, [number, number, number]> = {
  small: [2, 1, 0],
  medium: [1, 2, 1],
  large: [0, 1, 2],
};

export const NEED_SCORES: Record<string, [number, number, number]> = {
  basic: [3, 0, 0],
  navigation: [0, 3, 1],
  fullAuto: [0, 1, 3],
};

export const SELFCLEAN_SCORES: Record<string, [number, number, number]> = {
  yes: [0, 0, 3],
  no: [1, 0, 0],
};

const ORDER: ProductId[] = ['lite', 'pro', 'ultra'];
const BUDGET_MAX: Record<string, number> = {
  below500: 500,
  mid: 1000,
  above1000: Number.MAX_SAFE_INTEGER,
};

export interface MatchedAnswer {
  question: string;
  answer: string;
  favours: ProductId | 'none';
}

export interface RecommendationResult {
  topId: ProductId;
  alternativeId: ProductId;
  overBudget: boolean;
  /** The transparent rule that decided the pick, shown to the user. */
  note: string;
  reasons: string[];
  alternativeReasons: string[];
  matchedAnswers: MatchedAnswer[];
}

function scoresFor(answers: Answers): Record<ProductId, number> {
  const rows: { table: Record<string, [number, number, number]>; id: QuestionId }[] = [
    { table: BUDGET_SCORES, id: 'budget' },
    { table: FREQUENCY_SCORES, id: 'frequency' },
    { table: AREA_SCORES, id: 'area' },
    { table: NEED_SCORES, id: 'need' },
    { table: SELFCLEAN_SCORES, id: 'selfClean' },
  ];
  const totals: Record<ProductId, number> = { lite: 0, pro: 0, ultra: 0 };
  for (const { table, id } of rows) {
    const value = answers[id];
    const deltas = table[value];
    if (!deltas) throw new Error(`Unknown answer "${value}" for question "${id}".`);
    totals.lite += deltas[0];
    totals.pro += deltas[1];
    totals.ultra += deltas[2];
  }
  return totals;
}

/** Which model does a single answer favour (or 'none' on a tie)? */
function answerFavour(id: QuestionId, value: string): ProductId | 'none' {
  const tables: Record<QuestionId, Record<string, [number, number, number]>> = {
    budget: BUDGET_SCORES,
    frequency: FREQUENCY_SCORES,
    area: AREA_SCORES,
    need: NEED_SCORES,
    selfClean: SELFCLEAN_SCORES,
  };
  const deltas = tables[id][value];
  const max = Math.max(...deltas);
  const winners = ORDER.filter((_, i) => deltas[i] === max);
  return winners.length === 1 ? winners[0] : 'none';
}

/** Tie-break: need match → self-clean request → budget fit → most features → cheapest. */
function compareTie(a: ProductId, b: ProductId, answers: Answers): number {
  const rank = (id: ProductId): [number, number, number, number, number] => {
    const product = getProduct(id);
    const needMatch = answerFavour('need', answers.need) === id ? 1 : 0;
    const selfCleanMatch = answers.selfClean === 'yes' && id === 'ultra' ? 1 : 0;
    const budgetFit = product.price <= BUDGET_MAX[answers.budget] ? 1 : 0;
    const featureCount = ['appControl', 'autoDustCollection', 'autoMopCleaning'].filter(
      (k) => product.specs[k as keyof typeof product.specs] === 'Yes'
    ).length;
    return [needMatch, selfCleanMatch, budgetFit, featureCount, -product.price];
  };
  const ra = rank(a);
  const rb = rank(b);
  for (let i = 0; i < ra.length; i += 1) {
    if (ra[i] !== rb[i]) return rb[i] - ra[i];
  }
  return 0;
}

function sortByScore(answers: Answers): ProductId[] {
  const totals = scoresFor(answers);
  return [...ORDER].sort((a, b) => {
    if (totals[b] !== totals[a]) return totals[b] - totals[a];
    return compareTie(a, b, answers);
  });
}

/* ------------------------- explanation copy ------------------------- */

type Lines = Record<ProductId, string>;

const BUDGET_LINES: Record<string, Lines> = {
  below500: {
    lite: 'Your budget is below RM500 and the Duomi LITE costs RM499 — it fits without stretching.',
    pro: 'The Duomi PRO at RM999 goes above your budget of below RM500 — worth it if smarter navigation matters more than the price cap.',
    ultra: 'You asked for features only the Duomi ULTRA offers, but at RM1,999 it is far above your budget of below RM500.',
  },
  mid: {
    lite: 'At RM499, the Duomi LITE sits comfortably inside your RM500 – RM1,000 budget, leaving you room to spare.',
    pro: 'The Duomi PRO costs RM999 — right inside your RM500 – RM1,000 budget.',
    ultra: 'You asked for features only the Duomi ULTRA offers, but at RM1,999 it is above your RM500 – RM1,000 budget.',
  },
  above1000: {
    lite: 'At RM499, the Duomi LITE is a smart, economical pick that stays far below your budget.',
    pro: 'At RM999, the Duomi PRO is comfortably within your budget.',
    ultra: 'At RM1,999, the Duomi ULTRA fits within your budget of above RM1,000.',
  },
};

const NEED_LINES: Record<string, Lines> = {
  basic: {
    lite: 'You need basic, dependable cleaning — the LITE is built for exactly that, with app control included.',
    pro: 'The PRO covers basic cleaning easily, and gives you room to grow into smarter navigation.',
    ultra: 'The ULTRA covers everyday cleaning and adds the self-cleaning features you asked about.',
  },
  navigation: {
    lite: 'The LITE keeps basic cleaning simple, though it does not include LiDAR navigation.',
    pro: 'You asked for smarter navigation — the PRO\u2019s LiDAR mapping and obstacle avoidance are built for it.',
    ultra: 'You asked for smarter navigation — the ULTRA pairs AI with LiDAR for the most precise routes.',
  },
  fullAuto: {
    lite: 'The LITE handles everyday cleaning, though it does not include the self-cleaning features.',
    pro: 'The PRO brings LiDAR navigation and obstacle avoidance, but not automatic self-cleaning.',
    ultra: 'You asked for full automatic cleaning — the ULTRA empties its own dust and cleans its own mop.',
  },
};

const AREA_LINES: Record<string, Lines> = {
  small: {
    lite: 'The LITE is right-sized for small spaces such as apartments and condos.',
    pro: 'A small home is easy territory for the PRO\u2019s precise LiDAR mapping.',
    ultra: 'Even in a small space, the ULTRA keeps daily upkeep effortless with its self-cleaning station.',
  },
  medium: {
    lite: 'The LITE covers a medium space well when you run it on a regular schedule.',
    pro: 'A medium home is where the PRO\u2019s efficient LiDAR routes really shine.',
    ultra: 'In a medium home, the ULTRA\u2019s auto-emptying station keeps daily cleaning hands-off.',
  },
  large: {
    lite: 'The LITE can cover a large home, though you may want to split cleaning into zones.',
    pro: 'The PRO maps a large home efficiently with LiDAR navigation.',
    ultra: 'A large home benefits most from the ULTRA — it cleans, empties and maintains itself.',
  },
};

const SELFCLEAN_LINES: Record<string, Lines> = {
  yes: {
    lite: 'You asked for self-cleaning — only the ULTRA offers it, so the LITE cannot cover this request.',
    pro: 'You asked for self-cleaning — only the ULTRA offers it, so the PRO cannot cover this request.',
    ultra: 'Only the ULTRA offers the self-cleaning you asked for: automatic dust collection and mop cleaning.',
  },
  no: {
    lite: 'You don\u2019t need self-cleaning, so you are not paying for features you will not use.',
    pro: 'You don\u2019t need self-cleaning — the PRO focuses your money on navigation instead.',
    ultra: 'You don\u2019t need self-cleaning, though the ULTRA includes it for a fully hands-off routine.',
  },
};

const ALTERNATIVE_LINES: Record<string, string> = {
  'ultra->pro':
    'The PRO is a more affordable step up — LiDAR navigation and obstacle avoidance at RM999.',
  'ultra->lite':
    'The LITE covers everyday basic cleaning at RM499 if you want to stay well under budget.',
  'pro->lite':
    'The LITE fits your budget at RM499 and covers basic cleaning with app control.',
  'pro->ultra':
    'If you want to go fully hands-off, the ULTRA adds automatic dust collection and mop cleaning for RM1,999.',
  'lite->pro':
    'If your space grows or you want smarter routes, the PRO adds LiDAR navigation and obstacle avoidance for RM999.',
  'lite->ultra':
    'If you ever want a fully automatic routine, the ULTRA adds self-cleaning for RM1,999.',
};

export function getRecommendation(answers: Answers): RecommendationResult {
  const missing = QUESTIONS.filter((q) => !(q.id in answers) || !answers[q.id]);
  if (missing.length > 0) {
    throw new Error(`Smart Model Matching needs an answer for: ${missing.map((q) => q.id).join(', ')}.`);
  }

  const ranked = sortByScore(answers);
  const budgetMax = BUDGET_MAX[answers.budget];

  let topId = ranked[0];
  let alternativeId = ranked[1];

  // Special rule: self-cleaning is only available on the ULTRA. If the user
  // asked for it on a limited budget, recommend the ULTRA as the feature match
  // (with a clear budget warning) and offer the PRO as the more affordable
  // alternative.
  if (answers.selfClean === 'yes' && answers.budget !== 'above1000') {
    topId = 'ultra';
    alternativeId = 'pro';
  } else if (getProduct(topId).price > budgetMax) {
    // The best-scoring model is over budget: keep it as the feature match but
    // replace the alternative with the best model that fits the budget.
    const inBudget = ranked.filter((id) => getProduct(id).price <= budgetMax);
    alternativeId = inBudget[0] ?? alternativeId;
  }

  const top = getProduct(topId);
  const overBudget = top.price > budgetMax;

  const reasons = [
    BUDGET_LINES[answers.budget][topId],
    NEED_LINES[answers.need][topId],
    AREA_LINES[answers.area][topId],
    SELFCLEAN_LINES[answers.selfClean][topId],
  ];

  const alt = getProduct(alternativeId);
  let alternativeReasons = [ALTERNATIVE_LINES[`${topId}->${alternativeId}`]];
  if (answers.budget === 'below500' && alt.price > 500) {
    alternativeReasons = [
      ...alternativeReasons,
      'Note: at RM999 it is still above your below-RM500 budget — the LITE at RM499 is the only model under RM500.',
    ];
  }

  const note = overBudget
    ? `${top.name} is the best feature match for your answers, but at ${formatRM(top.price)} it exceeds your budget. ` +
      `${alt.name} is our more affordable alternative — and the table below shows how they compare.`
    : `${top.name} is the best overall match for your answers at ${formatRM(top.price)}. ` +
      `If you want a second option, ${alt.name} is our alternative pick.`;

  const matchedAnswers: MatchedAnswer[] = QUESTIONS.map((q) => {
    const option = q.options.find((o) => o.value === answers[q.id]);
    return {
      question: q.question,
      answer: option?.label ?? answers[q.id],
      favours: answerFavour(q.id, answers[q.id]),
    };
  });

  return { topId, alternativeId, overBudget, note, reasons, alternativeReasons, matchedAnswers };
}
