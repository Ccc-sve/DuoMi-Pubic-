import { describe, expect, it } from 'vitest';
import { getRecommendation, type Answers } from '../data/recommendations';

const base: Answers = {
  budget: 'mid',
  frequency: 'weekly',
  area: 'medium',
  need: 'navigation',
  selfClean: 'no',
};

describe('Smart Model Matching — rule-based recommendation engine', () => {
  it('recommends the LITE for a low budget with basic needs', () => {
    const result = getRecommendation({
      ...base,
      budget: 'below500',
      frequency: 'occasionally',
      area: 'small',
      need: 'basic',
    });
    expect(result.topId).toBe('lite');
    expect(result.alternativeId).toBe('pro');
    expect(result.overBudget).toBe(false);
    expect(result.reasons).toHaveLength(4);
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

  it('special rule: self-cleaning request + limited budget → ULTRA feature match with budget warning, PRO as alternative', () => {
    const result = getRecommendation({
      ...base,
      budget: 'below500',
      frequency: 'daily',
      area: 'small',
      need: 'basic',
      selfClean: 'yes',
    });
    expect(result.topId).toBe('ultra');
    expect(result.alternativeId).toBe('pro');
    expect(result.overBudget).toBe(true);
    expect(result.note.key).toBe('rec.noteOver');
  });

  it('applies the same special rule for the RM500–RM1,000 budget band', () => {
    const result = getRecommendation({ ...base, need: 'fullAuto', selfClean: 'yes' });
    expect(result.topId).toBe('ultra');
    expect(result.alternativeId).toBe('pro');
    expect(result.overBudget).toBe(true);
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

  it('flags an over-budget navigation match and offers the in-budget LITE', () => {
    // below RM500 + smarter navigation: the PRO is the feature match but over budget.
    const result = getRecommendation({
      ...base,
      budget: 'below500',
      area: 'medium',
      need: 'navigation',
    });
    expect(result.topId).toBe('pro');
    expect(result.overBudget).toBe(true);
    expect(result.alternativeId).toBe('lite');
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

  it('always returns a different alternative model', () => {
    const combos: Answers[] = [
      { budget: 'below500', frequency: 'occasionally', area: 'small', need: 'basic', selfClean: 'no' },
      { budget: 'below500', frequency: 'daily', area: 'large', need: 'fullAuto', selfClean: 'no' },
      { budget: 'mid', frequency: 'weekly', area: 'medium', need: 'navigation', selfClean: 'no' },
      { budget: 'mid', frequency: 'daily', area: 'large', need: 'fullAuto', selfClean: 'yes' },
      { budget: 'above1000', frequency: 'occasionally', area: 'small', need: 'basic', selfClean: 'yes' },
      { budget: 'above1000', frequency: 'daily', area: 'large', need: 'navigation', selfClean: 'no' },
    ];
    for (const answers of combos) {
      const result = getRecommendation(answers);
      expect(result.alternativeId).not.toBe(result.topId);
      expect(['lite', 'pro', 'ultra']).toContain(result.topId);
      expect(['lite', 'pro', 'ultra']).toContain(result.alternativeId);
    }
  });
});
