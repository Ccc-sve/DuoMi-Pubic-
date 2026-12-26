import { useEffect, useRef, useState } from 'react';
import { ComparisonTable } from '../components/ComparisonTable';
import { RecommendationForm } from '../components/RecommendationForm';
import { RecommendationResultPanel } from '../components/RecommendationResult';
import { SectionHeading } from '../components/SectionHeading';
import type { RecommendationResult } from '../data/recommendations';

const STORAGE_KEY = 'duomi-recommendation-v1';

function loadSaved(): RecommendationResult | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RecommendationResult;
    if (!parsed || typeof parsed !== 'object' || !parsed.topId || !parsed.alternativeId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function CompareModels() {
  const [result, setResult] = useState<RecommendationResult | null>(loadSaved);
  const [formKey, setFormKey] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);

  // Keep the last recommendation so a refresh does not lose the answer.
  useEffect(() => {
    try {
      if (result) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage unavailable — the in-page result still works.
    }
  }, [result]);

  const handleResult = (next: RecommendationResult) => {
    setResult(next);
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  // "Start over" clears the result and remounts the questionnaire so the
  // answers are reset too.
  const handleReset = () => {
    setResult(null);
    setFormKey((key) => key + 1);
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">Compare models</p>
          <h1>Answer five questions, or go straight to the table</h1>
          <p className="page-head__lede">
            Smart Model Matching recommends the right Duomi for your home — then the side-by-side
            table lets you check every detail for yourself.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Smart Model Matching">
        <div className="container compare-grid">
          <RecommendationForm key={formKey} onResult={handleResult} />
          <div ref={resultRef}>
            <RecommendationResultPanel result={result} onReset={handleReset} />
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Product comparison table">
        <div className="container">
          <SectionHeading
            center
            id="comparison-title"
            kicker="Side by side"
            title="Side by side"
            lede={
              result
                ? 'Your best match is highlighted so you can spot the differences at a glance.'
                : 'Every spec that matters, in one honest table. Answer the questions above to highlight your match.'
            }
          />
          <ComparisonTable highlightedId={result?.topId ?? null} />
        </div>
      </section>

      <section className="section" aria-label="How the matching works">
        <div className="container">
          <SectionHeading
            center
            id="method-title"
            kicker="Transparency"
            title="How the matching works"
            lede="Here is exactly how your answers become a recommendation."
          />
          <div className="grid-4">
            <div className="method-card">
              <span className="method-card__num">1</span>
              <h3>Your budget sets the limit</h3>
              <p>We only suggest a model you can afford — and we say so if the feature match goes over.</p>
            </div>
            <div className="method-card">
              <span className="method-card__num">2</span>
              <h3>Every answer adds points</h3>
              <p>Each choice adds points to the models it suits. “Self-cleaning: yes”, for example, only helps the ULTRA.</p>
            </div>
            <div className="method-card">
              <span className="method-card__num">3</span>
              <h3>The highest score wins</h3>
              <p>The model with the most points becomes your recommendation, with the runner-up shown as the alternative.</p>
            </div>
            <div className="method-card">
              <span className="method-card__num">4</span>
              <h3>On a tie, we suggest the cheaper model</h3>
              <p>If two models score the same, the more affordable one wins — no surprise prices, ever.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
