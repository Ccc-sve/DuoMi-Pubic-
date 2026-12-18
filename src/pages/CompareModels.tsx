import { useEffect, useRef, useState } from 'react';
import { ComparisonTable } from '../components/ComparisonTable';
import { RecommendationForm } from '../components/RecommendationForm';
import { RecommendationResultPanel } from '../components/RecommendationResult';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icons';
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
          <p className="kicker kicker--light">Compare Models</p>
          <h1>Find your DUOMI in five questions</h1>
          <p className="page-head__lede">
            Answer a short questionnaire and our transparent, rule-based matcher recommends the
            right model — then check the side-by-side table to confirm it for yourself.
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
            title="Product comparison table"
            lede={
              result
                ? 'Your best match is highlighted so you can spot the differences at a glance.'
                : 'Every spec that matters, in one honest table. Answer the questions above to highlight your match.'
            }
          />
          <ComparisonTable highlightedId={result?.topId ?? null} />
        </div>
      </section>

      <section className="section" aria-label="How Smart Model Matching works">
        <div className="container">
          <SectionHeading
            center
            id="method-title"
            kicker="Transparency"
            title="How Smart Model Matching works"
            lede="No black boxes. Here is exactly how your answers become a recommendation."
          />
          <div className="grid-3">
            <div className="method-card">
              <span className="method-card__num">1</span>
              <h3>Every answer scores the models</h3>
              <p>
                Each choice adds points to the models it suits. “Self-cleaning: yes”, for example,
                only helps the ULTRA — it is the only model with that feature.
              </p>
            </div>
            <div className="method-card">
              <span className="method-card__num">2</span>
              <h3>The highest score wins</h3>
              <p>
                The model with the most points becomes your recommendation, and the runner-up is
                shown as the alternative.
              </p>
            </div>
            <div className="method-card">
              <span className="method-card__num">3</span>
              <h3>Budget gets an honest flag</h3>
              <p>
                If the best feature match exceeds your budget, we say so clearly and offer the best
                model that fits instead — no surprise prices.
              </p>
            </div>
          </div>
          <p className="method-note">
            <Icon name="info" size={16} />
            “Smart Recommendation” is a rule-based matching tool built for this project. It is not
            an AI system — it simply scores your answers against fixed, published rules.
          </p>
        </div>
      </section>
    </>
  );
}
