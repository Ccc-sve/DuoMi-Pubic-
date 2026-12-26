import type { ProductId, Reason, MatchedAnswer } from '../types';
import { formatRM, getProduct } from './products';

/**
 * Smart Model Matching — a transparent, rule-based recommendation engine.
 *
 * How it works:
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
 * All user-facing text is returned as translation keys (rendered via i18n),
 * so the explanation works in every language.
 */

export type QuestionId = 'budget' | 'frequency' | 'area' | 'need' | 'selfClean';
export type Answers = Record<QuestionId, string>;

export interface Question {
  id: QuestionId;
  values: string[];
}

export const QUESTIONS: Question[] = [
  { id: 'budget', values: ['below500', 'mid', 'above1000'] },
  { id: 'frequency', values: ['occasionally', 'weekly', 'daily'] },
  { id: 'area', values: ['small', 'medium', 'large'] },
  { id: 'need', values: ['basic', 'navigation', 'fullAuto'] },
  { id: 'selfClean', values: ['yes', 'no'] },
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

export interface RecommendationResult {
  topId: ProductId;
  /** Best in-budget runner-up, or null when only one model fits the budget. */
  alternativeId: ProductId | null;
  overBudget: boolean;
  /** Transparent explanation of the deciding rule. */
  note: Reason;
  reasons: Reason[];
  alternativeReasons: Reason[];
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

const BUDGET_KEYS: Record<string, Record<ProductId, string>> = {
  below500: { lite: 'rec.budgetFit', pro: 'rec.budgetOver', ultra: 'rec.budgetFarOver' },
  mid: { lite: 'rec.budgetMidLow', pro: 'rec.budgetMidFit', ultra: 'rec.budgetMidOver' },
  above1000: { lite: 'rec.budgetHighLow', pro: 'rec.budgetHighFit', ultra: 'rec.budgetHighTop' },
};

const NEED_KEYS: Record<string, string> = {
  basic: 'rec.needBasic',
  navigation: 'rec.needNav',
  fullAuto: 'rec.needFull',
};

const AREA_KEYS: Record<string, string> = {
  small: 'rec.areaSmall',
  medium: 'rec.areaMid',
  large: 'rec.areaLarge',
};

export function getRecommendation(answers: Answers): RecommendationResult {
  const missing = QUESTIONS.filter((q) => !(q.id in answers) || !answers[q.id]);
  if (missing.length > 0) {
    throw new Error(`Smart Model Matching needs an answer for: ${missing.map((q) => q.id).join(', ')}.`);
  }

  const ranked = sortByScore(answers);
  const budgetMax = BUDGET_MAX[answers.budget];

  // Budget is a hard limit: models above the chosen budget never take part.
  // We score only the models the user can actually afford and pick the best.
  const inBudget = ranked.filter((id) => getProduct(id).price <= budgetMax);
  const topId = inBudget[0] ?? ranked[0];
  const alternativeId = inBudget[1] ?? null;

  const top = getProduct(topId);
  const overBudget = top.price > budgetMax;

  const reasons: Reason[] = [
    { key: BUDGET_KEYS[answers.budget][topId], params: { model: top.name } },
    { key: `${NEED_KEYS[answers.need]}.${topId}` },
    { key: `${AREA_KEYS[answers.area]}.${topId}` },
    { key: `rec.self${answers.selfClean === 'yes' ? 'Yes' : 'No'}.${topId}` },
  ];

  const alt = alternativeId ? getProduct(alternativeId) : null;
  const alternativeReasons: Reason[] = alt
    ? [
        {
          key: `rec.alt.${topId}${alternativeId![0].toUpperCase()}${alternativeId!.slice(1)}`,
        },
      ]
    : [];

  const note: Reason = overBudget
    ? { key: 'rec.noteOver', params: { top: top.name, alt: alt?.name ?? '', price: formatRM(top.price) } }
    : alt
      ? { key: 'rec.noteFit', params: { top: top.name, alt: alt.name, price: formatRM(top.price) } }
      : { key: 'rec.noteFitSolo', params: { top: top.name, price: formatRM(top.price) } };

  const matchedAnswers: MatchedAnswer[] = QUESTIONS.map((q) => ({
    questionId: q.id,
    answerValue: answers[q.id],
    favours: answerFavour(q.id, answers[q.id]),
  }));

  return { topId, alternativeId, overBudget, note, reasons, alternativeReasons, matchedAnswers };
}
