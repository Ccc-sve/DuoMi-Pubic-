import { useState } from 'react';
import type { FormEvent } from 'react';
import { QUESTIONS, getRecommendation } from '../data/recommendations';
import type { Answers, RecommendationResult } from '../data/recommendations';
import { useI18n } from '../i18n';
import { Icon } from './Icons';

interface RecommendationFormProps {
  onResult: (result: RecommendationResult) => void;
  /** Pre-fill the form (e.g. answers restored from LocalStorage). */
  initialAnswers?: Partial<Answers>;
}

/**
 * Smart Model Matching questionnaire — five questions, one button.
 * The button stays disabled until every question is answered, and a live
 * progress line tells the user how far along they are.
 */
export function RecommendationForm({ onResult, initialAnswers = {} }: RecommendationFormProps) {
  const { t } = useI18n();
  const [answers, setAnswers] = useState<Partial<Answers>>(initialAnswers);

  const answeredCount = QUESTIONS.filter((q) => Boolean(answers[q.id])).length;
  const complete = answeredCount === QUESTIONS.length;

  const choose = (questionId: keyof Answers, value: string) => {
    setAnswers((current) => ({ ...current, [questionId]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!complete) return;
    onResult(getRecommendation(answers as Answers));
  };

  return (
    <form className="matcher" onSubmit={handleSubmit} aria-label={t('matcher.title')}>
      <div className="matcher__head">
        <h3>{t('matcher.title')}</h3>
        <p>{t('matcher.intro')}</p>
        <p className="matcher__progress" aria-live="polite">
          <span className="matcher__progress-bar" style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }} />
          <span className="matcher__progress-text">
            {t('matcher.progress', { answered: answeredCount, total: QUESTIONS.length })}
          </span>
        </p>
      </div>

      {QUESTIONS.map((question, index) => (
        <fieldset className="q" key={question.id}>
          <legend className="q__legend">
            <span className="q__num" aria-hidden="true">
              {index + 1}
            </span>
            <span>{t(`q.${question.id}`)}</span>
          </legend>
          <p className="q__hint">{t(`q.${question.id}.hint`)}</p>
          <div className="q__options">
            {question.values.map((value) => {
              const checked = answers[question.id] === value;
              return (
                <label key={value} className={`q__option${checked ? ' is-checked' : ''}`}>
                  <input
                    type="radio"
                    name={question.id}
                    value={value}
                    checked={checked}
                    onChange={() => choose(question.id, value)}
                  />
                  <span className="q__option-card">
                    {checked && <Icon name="checkCircle" size={16} className="q__option-check" />}
                    {t(`q.${question.id}.${value}`)}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="matcher__submit">
        <button type="submit" className="btn btn-accent btn-lg" disabled={!complete}>
          {t('matcher.submit')}
        </button>
        {!complete && <p className="matcher__hint-text">{t('matcher.hint')}</p>}
      </div>
    </form>
  );
}
