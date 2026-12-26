import { useEffect, useMemo, useRef, useState } from 'react';
import { ComparisonTable } from '../components/ComparisonTable';
import { RecommendationForm } from '../components/RecommendationForm';
import { RecommendationResultPanel } from '../components/RecommendationResult';
import { SectionHeading } from '../components/SectionHeading';
import { useI18n } from '../i18n';
import { getRecommendation, QUESTIONS } from '../data/recommendations';
import type { Answers, RecommendationResult } from '../data/recommendations';

const STORAGE_KEY = 'duomi-matching-answers-v1';

/** Load the user's saved answers, validating the shape. */
function loadSavedAnswers(): Answers | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, string>;
    const answers = {} as Answers;
    for (const question of QUESTIONS) {
      const value = parsed[question.id];
      if (!question.values.includes(value)) return null;
      answers[question.id] = value;
    }
    return answers;
  } catch {
    return null;
  }
}

export function CompareModels() {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<Answers | null>(loadSavedAnswers);
  const [formKey, setFormKey] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);

  // Recompute the recommendation from the saved answers whenever they change,
  // so switching language never shows stale copy.
  const result: RecommendationResult | null = useMemo(
    () => (answers ? getRecommendation(answers) : null),
    [answers]
  );

  useEffect(() => {
    try {
      if (answers) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage unavailable — the in-page result still works.
    }
  }, [answers]);

  const handleResult = (next: RecommendationResult) => {
    // Rebuild the answers object from the matched rows so it persists.
    const saved = {} as Answers;
    for (const row of next.matchedAnswers) {
      saved[row.questionId as keyof Answers] = row.answerValue;
    }
    setAnswers(saved);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  // "Start over" clears the answers and remounts the questionnaire so the
  // form resets too.
  const handleReset = () => {
    setAnswers(null);
    setFormKey((key) => key + 1);
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">{t('compare.kicker')}</p>
          <h1>{t('compare.title')}</h1>
          <p className="page-head__lede">{t('compare.lede')}</p>
        </div>
      </header>

      <section className="section" aria-label={t('matcher.title')}>
        <div className="container compare-grid">
          <RecommendationForm key={formKey} onResult={handleResult} initialAnswers={answers ?? {}} />
          <div ref={resultRef}>
            <RecommendationResultPanel result={result} onReset={handleReset} />
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label={t('cmp.title')}>
        <div className="container">
          <SectionHeading
            center
            id="comparison-title"
            kicker={t('cmp.kicker')}
            title={t('cmp.title')}
            lede={result ? t('cmp.ledeWithMatch') : t('cmp.lede')}
          />
          <ComparisonTable highlightedId={result?.topId ?? null} />
        </div>
      </section>

      <section className="section" aria-label={t('method.title')}>
        <div className="container">
          <SectionHeading
            center
            id="method-title"
            kicker={t('method.kicker')}
            title={t('method.title')}
            lede={t('method.lede')}
          />
          <div className="grid-4">
            {[1, 2, 3, 4].map((step) => (
              <div className="method-card" key={step}>
                <span className="method-card__num">{step}</span>
                <h3>{t(`method.${step}t`)}</h3>
                <p>{t(`method.${step}p`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
