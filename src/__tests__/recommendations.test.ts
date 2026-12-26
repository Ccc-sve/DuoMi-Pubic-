import { describe, expect, it } from 'vitest';
import { getRecommendation, type Answers } from '../data/recommendations';
import { getProduct } from '../data/products';

const base: Answers = {
  budget: 'mid',
  frequency: 'weekly',
  area: 'medium',
  need: 'navigation',
  selfClean: 'no',
};

describe('Smart Model Matching — rule-based recommendation engine', () => {
  it('recommends the LITE for a low budget with basic needs (no in-budget alternative)', () => {
    const result = getRecommendation({
      ...base,
      budget: 'below500',
      frequency: 'occasionally',
      area: 'small',
      need: 'basic',
    });
    expect(result.topId).toBe('lite');
    expect(result.alternativeId).toBeNull();
    expect(result.overBudget).toBe(false);
    expect(result.reasons).toHaveLength(4);
    expect(result.note.key).toBe('rec.noteFitSolo');
  });

  it('recommends the PRO for smarter navigation in a mid budget', () => {
    const result = getRecommendation(base);
    expect(result.topId).toBe('pro');
    expect(result.alternativeId).toBe('lite');
    expect(result.overBudget).toBe(false);
  });

  it('recommends the ULTRA for full automation with a high budget', () => {
    const result = getRecommendation({
      ...base,
      budget: 'above1000',
      frequency: 'daily',
      area: 'large',
      need: 'fullAuto',
      selfClean: 'yes',
    });
    expect(result.topId).toBe('ultra');
    expect(result.alternativeId).toBe('pro');
    expect(result.overBudget).toBe(false);
  });

  it('keeps below-RM500 self-cleaning requests within budget → LITE, never ULTRA', () => {
    const result = getRecommendation({
      ...base,
      budget: 'below500',
      frequency: 'daily',
      area: 'small',
      need: 'basic',
      selfClean: 'yes',
    });
    expect(result.topId).toBe('lite');
    expect(result.alternativeId).toBeNull();
    expect(result.overBudget).toBe(false);
    expect(result.note.key).toBe('rec.noteFitSolo');
  });

  it('keeps mid-budget self-cleaning requests within RM1,000 → PRO (ULTRA is above budget)', () => {
    const result = getRecommendation({ ...base, need: 'fullAuto', selfClean: 'yes' });
    expect(result.topId).toBe('pro');
    expect(result.alternativeId).toBe('lite');
    expect(result.overBudget).toBe(false);
  });

  it('keeps the LITE when a high budget still points at basic cleaning', () => {
    const result = getRecommendation({
      ...base,
      budget: 'above1000',
      frequency: 'occasionally',
      area: 'small',
      need: 'basic',
    });
    expect(result.topId).toBe('lite');
    expect(result.alternativeId).toBe('pro');
  });

  it('keeps below-RM500 navigation requests within budget → LITE, no over-budget pick', () => {
    // below RM500 + smarter navigation: the PRO would score well, but it is out of budget.
    const result = getRecommendation({
      ...base,
      budget: 'below500',
      area: 'medium',
      need: 'navigation',
    });
    expect(result.topId).toBe('lite');
    expect(result.overBudget).toBe(false);
    expect(result.alternativeId).toBeNull();
  });

  it('prefers the ULTRA for navigation when the budget allows the flagship', () => {
    const result = getRecommendation({
      ...base,
      budget: 'above1000',
      frequency: 'daily',
      area: 'large',
      need: 'navigation',
    });
    expect(result.topId).toBe('ultra');
    expect(result.alternativeId).toBe('pro');
    expect(result.overBudget).toBe(false);
  });

  it('produces one matched-answer row per question, keyed by ids', () => {
    const result = getRecommendation(base);
    expect(result.matchedAnswers).toHaveLength(5);
    const budgetRow = result.matchedAnswers.find((r) => r.questionId === 'budget');
    expect(budgetRow?.answerValue).toBe('mid');
    expect(budgetRow?.favours).toBe('pro');
    const selfCleanRow = result.matchedAnswers.find((r) => r.questionId === 'selfClean');
    expect(selfCleanRow?.favours).toBe('lite');
  });

  it('returns structured reasons with translation keys', () => {
    const result = getRecommendation(base);
    expect(result.reasons).toHaveLength(4);
    for (const reason of result.reasons) {
      expect(typeof reason.key).toBe('string');
    }
    expect(result.note.key).toMatch(/^rec\.note/);
  });

  it('throws a helpful error for incomplete answers', () => {
    expect(() => getRecommendation({ budget: 'mid' } as Answers)).toThrow(/needs an answer/);
  });

  it('never recommends or offers a model above the chosen budget (all 162 answer combinations)', () => {
    const budgetMax: Record<string, number> = {
      below500: 500,
      mid: 1000,
      above1000: Number.MAX_SAFE_INTEGER,
    };
    const combos: Answers[] = [];
    for (const budget of ['below500', 'mid', 'above1000']) {
      for (const frequency of ['occasionally', 'weekly', 'daily']) {
        for (const area of ['small', 'medium', 'large']) {
          for (const need of ['basic', 'navigation', 'fullAuto']) {
            for (const selfClean of ['yes', 'no']) {
              combos.push({ budget, frequency, area, need, selfClean });
            }
          }
        }
      }
    }
    expect(combos).toHaveLength(162);
    for (const answers of combos) {
      const result = getRecommendation(answers);
      expect(getProduct(result.topId).price).toBeLessThanOrEqual(budgetMax[answers.budget]);
      expect(result.overBudget).toBe(false);
      if (result.alternativeId) {
        expect(result.alternativeId).not.toBe(result.topId);
        expect(getProduct(result.alternativeId).price).toBeLessThanOrEqual(budgetMax[answers.budget]);
      }
    }
  });
});
