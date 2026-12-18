import type { RecommendationResult } from '../data/recommendations';
import { getProduct, formatRM } from '../data/products';
import { Icon } from './Icons';
import { Img } from './Img';

interface RecommendationResultProps {
  result: RecommendationResult | null;
  onReset: () => void;
}

/** Right-hand panel of the Compare Models page. */
export function RecommendationResultPanel({ result, onReset }: RecommendationResultProps) {
  if (!result) {
    return (
      <div className="rec rec--empty" aria-live="polite">
        <span className="rec__icon">
          <Icon name="target" size={40} />
        </span>
        <h3>Your recommendation will appear here</h3>
        <p>
          Answer the five questions on the left and press
          <strong> Get My Recommendation</strong>. You will see the best model for you, why it
          matches, and a more affordable alternative — plus a side-by-side comparison below.
        </p>
        <ol className="rec__steps">
          <li>Tell us your budget</li>
          <li>Share your cleaning habits</li>
          <li>Get a clear, explained pick</li>
        </ol>
      </div>
    );
  }

  const top = getProduct(result.topId);
  const alternative = getProduct(result.alternativeId);

  return (
    <div className="rec" aria-live="polite">
      <div className="rec__head">
        <h3>Your Smart Recommendation</h3>
        <span className="chip chip--info">
          <Icon name="info" size={14} />
          Rule-based matcher — not AI
        </span>
      </div>

      <div className={`rec__top${result.overBudget ? ' rec__top--over' : ''}`}>
        <span className="match-label">
          <span aria-hidden="true">★</span> Best Match for You
        </span>
        <div className="rec__product">
          <div className={`rec__thumb rec__thumb--${top.accent}`}>
            <Img src={top.image} alt={`${top.name} robot vacuum cleaner`} loading="lazy" />
          </div>
          <div className="rec__product-info">
            <h4>{top.name}</h4>
            <p className="rec__tagline">{top.tagline}</p>
            <p className="price-value">{formatRM(top.price)}</p>
          </div>
        </div>

        {result.overBudget && (
          <p className="rec__warn">
            <Icon name="alert" size={16} />
            Above your budget — see the note below.
          </p>
        )}

        <ul className="rec__reasons">
          {result.reasons.map((reason) => (
            <li key={reason}>
              <Icon name="check" size={16} />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rec__alt">
        <h4>
          {result.overBudget ? 'More affordable alternative' : 'Alternative pick'}
        </h4>
        <div className="rec__product rec__product--alt">
          <div className={`rec__thumb rec__thumb--${alternative.accent}`}>
            <Img src={alternative.image} alt={`${alternative.name} robot vacuum cleaner`} loading="lazy" />
          </div>
          <div className="rec__product-info">
            <p className="rec__alt-name">
              {alternative.name} · {formatRM(alternative.price)}
            </p>
            <ul className="rec__reasons">
              {result.alternativeReasons.map((reason) => (
                <li key={reason}>
                  <Icon name="check" size={15} />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <details className="rec__how">
        <summary>How your answers matched</summary>
        <table className="rec__matched">
          <thead>
            <tr>
              <th scope="col">Question</th>
              <th scope="col">Your answer</th>
              <th scope="col">Points towards</th>
            </tr>
          </thead>
          <tbody>
            {result.matchedAnswers.map((row) => (
              <tr key={row.question}>
                <th scope="row">{row.question}</th>
                <td>{row.answer}</td>
                <td>
                  {row.favours === 'none' ? (
                    <span className="chip">No strong lean</span>
                  ) : (
                    <span className={`chip chip--${row.favours}`}>{getProduct(row.favours).name}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rec__how-note">
          Every answer adds points to the models it suits (for example, “self-cleaning: yes” only
          helps the ULTRA, because it is the only model with that feature). The model with the
          highest total is recommended.
        </p>
      </details>

      <p className="rec__note">
        <Icon name="info" size={15} />
        {result.note}
      </p>

      <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
        <Icon name="refresh" size={15} />
        Start over
      </button>
    </div>
  );
}
