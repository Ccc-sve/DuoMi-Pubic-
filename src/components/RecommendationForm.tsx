import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  QUESTIONS,
  getRecommendation,
} from '../data/recommendations';
import type { Answers, RecommendationResult } from '../data/recommendations';
import { Icon } from './Icons';

interface RecommendationFormProps {
  onResult: (result: RecommendationResult) => void;
}

/**
 * Smart Model Matching questionnaire — five questions, one button.
 * The button stays disabled until every question is answered, and a live
 * progress line tells the user how far along they are.
 */
export function RecommendationForm({ onResult }: RecommendationFormProps) {
  const [answers, setAnswers] = useState<Partial<Answers>>({});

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
    <form className="matcher" onSubmit={handleSubmit} aria-label="Smart Model Matching questionnaire">
      <div className="matcher__head">
        <h3>Smart Model Matching</h3>
        <p>
          Five quick questions. Our transparent, rule-based matcher compares your answers against
          every DUOMI model — no AI, no guessing games.
        </p>
        <p className="matcher__progress" aria-live="polite">
          <span className="matcher__progress-bar" style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }} />
          <span className="matcher__progress-text">
            {answeredCount} of {QUESTIONS.length} questions answered
          </span>
        </p>
      </div>

      {QUESTIONS.map((question, index) => (
        <fieldset className="q" key={question.id}>
          <legend className="q__legend">
            <span className="q__num" aria-hidden="true">
              {index + 1}
            </span>
            <span>{question.question}</span>
          </legend>
          <p className="q__hint">{question.hint}</p>
          <div className="q__options">
            {question.options.map((option) => {
              const checked = answers[question.id] === option.value;
              return (
                <label
                  key={option.value}
                  className={`q__option${checked ? ' is-checked' : ''}`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option.value}
                    checked={checked}
                    onChange={() => choose(question.id, option.value)}
                  />
                  <span className="q__option-card">
                    {checked && <Icon name="checkCircle" size={16} className="q__option-check" />}
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="matcher__submit">
        <button type="submit" className="btn btn-accent btn-lg" disabled={!complete}>
          Get My Recommendation
        </button>
        {!complete && (
          <p className="matcher__hint-text">
            Answer all five questions to see your personal match.
          </p>
        )}
      </div>
    </form>
  );
}
