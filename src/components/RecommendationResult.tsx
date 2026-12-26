import type { RecommendationResult } from '../data/recommendations';
import { getProduct, formatRM } from '../data/products';
import { useI18n } from '../i18n';
import { Icon } from './Icons';
import { Img } from './Img';

interface RecommendationResultProps {
  result: RecommendationResult | null;
  onReset: () => void;
}

/** Right-hand panel of the Compare models page. */
export function RecommendationResultPanel({ result, onReset }: RecommendationResultProps) {
  const { t } = useI18n();

  if (!result) {
    return (
      <div className="rec rec--empty" aria-live="polite">
        <span className="rec__icon">
          <Icon name="target" size={40} />
        </span>
        <h3>{t('rec.empty.title')}</h3>
        <p>{t('rec.empty.text')}</p>
        <ol className="rec__steps">
          <li>{t('rec.empty.s1')}</li>
          <li>{t('rec.empty.s2')}</li>
          <li>{t('rec.empty.s3')}</li>
        </ol>
      </div>
    );
  }

  const top = getProduct(result.topId);
  const alternative = result.alternativeId ? getProduct(result.alternativeId) : null;

  return (
    <div className="rec" aria-live="polite">
      <div className="rec__head">
        <h3>{t('rec.title')}</h3>
      </div>

      <div className={`rec__top${result.overBudget ? ' rec__top--over' : ''}`}>
        <span className="match-label">
          <span aria-hidden="true">★</span> {t('rec.bestMatch')}
        </span>
        <div className="rec__product">
          <div className={`rec__thumb rec__thumb--${top.accent}`}>
            <Img src={top.image} alt={`${top.name} robot vacuum cleaner`} loading="lazy" />
          </div>
          <div className="rec__product-info">
            <h4>{top.name}</h4>
            <p className="rec__tagline">{t(`product.${top.id}.tagline`)}</p>
            <p className="price-value">{formatRM(top.price)}</p>
          </div>
        </div>

        {result.overBudget && (
          <p className="rec__warn">
            <Icon name="alert" size={16} />
            {t('rec.overBudget')}
          </p>
        )}

        <ul className="rec__reasons">
          {result.reasons.map((reason) => (
            <li key={reason.key + JSON.stringify(reason.params ?? {})}>
              <Icon name="check" size={16} />
              <span>{t(reason.key, reason.params)}</span>
            </li>
          ))}
        </ul>
      </div>

      {alternative && (
        <div className="rec__alt">
          <h4>{result.overBudget ? t('rec.altTitle') : t('rec.altTitleNormal')}</h4>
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
                  <li key={reason.key + JSON.stringify(reason.params ?? {})}>
                    <Icon name="check" size={15} />
                    <span>{t(reason.key, reason.params)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <details className="rec__how">
        <summary>{t('rec.howMatched')}</summary>
        <table className="rec__matched">
          <thead>
            <tr>
              <th scope="col">{t('rec.tableQuestion')}</th>
              <th scope="col">{t('rec.tableAnswer')}</th>
              <th scope="col">{t('rec.tablePoints')}</th>
            </tr>
          </thead>
          <tbody>
            {result.matchedAnswers.map((row) => (
              <tr key={row.questionId}>
                <th scope="row">{t(`q.${row.questionId}`)}</th>
                <td>{t(`q.${row.questionId}.${row.answerValue}`)}</td>
                <td>
                  {row.favours === 'none' ? (
                    <span className="chip">{t('rec.noLean')}</span>
                  ) : (
                    <span className={`chip chip--${row.favours}`}>{getProduct(row.favours).name}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="rec__how-note">{t('rec.howNote')}</p>
      </details>

      <p className="rec__note">
        <Icon name="info" size={15} />
        {t(result.note.key, result.note.params)}
      </p>

      <button type="button" className="btn btn-outline btn-sm" onClick={onReset}>
        <Icon name="refresh" size={15} />
        {t('rec.startOver')}
      </button>
    </div>
  );
}
