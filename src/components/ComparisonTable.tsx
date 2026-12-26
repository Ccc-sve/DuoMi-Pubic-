import type { ProductId } from '../types';
import { COMPARISON_CATEGORIES, PRODUCTS, formatRM } from '../data/products';
import { useI18n } from '../i18n';

interface ComparisonTableProps {
  /** The recommended model gets highlighted with a "Best Match for You" label. */
  highlightedId: ProductId | null;
}

/**
 * Side-by-side comparison of the three Duomi models.
 * Rows mirror the product data exactly — no extra specifications are invented.
 * On small screens the table scrolls horizontally with a sticky first column.
 */
export function ComparisonTable({ highlightedId }: ComparisonTableProps) {
  const { t } = useI18n();

  return (
    <div className="cmp">
      <div className="cmp__scroll" role="region" aria-label={t('cmp.title')} tabIndex={0}>
        <table className="cmp__table">
          <caption className="visually-hidden">{t('cmp.caption')}</caption>
          <thead>
            <tr>
              <th scope="col" className="cmp__feature-col">
                <span className="visually-hidden">{t('cmp.feature')}</span>
              </th>
              {PRODUCTS.map((product) => {
                const highlighted = highlightedId === product.id;
                return (
                  <th
                    key={product.id}
                    scope="col"
                    className={highlighted ? 'cmp__col--highlight' : undefined}
                  >
                    <span className="cmp__model">{product.name}</span>
                    <span className="cmp__model-price">{formatRM(product.price)}</span>
                    {highlighted && (
                      <span className="match-label">
                        <span aria-hidden="true">★</span> {t('rec.bestMatch')}
                      </span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t('cmp.price')}</th>
              {PRODUCTS.map((product) => (
                <td key={product.id} className={highlightedId === product.id ? 'is-highlighted' : undefined}>
                  {formatRM(product.price)}
                </td>
              ))}
            </tr>
            {COMPARISON_CATEGORIES.map(({ key, label }) => (
              <tr key={key}>
                <th scope="row">{t(label)}</th>
                {PRODUCTS.map((product) => {
                  const value = product.specs[key];
                  const highlighted = highlightedId === product.id;
                  return (
                    <td key={product.id} className={highlighted ? 'is-highlighted' : undefined}>
                      {value === '—' ? (
                        <span className="cmp__no">
                          <span aria-hidden="true">—</span>
                          <span className="visually-hidden">{t('cmp.notIncluded')}</span>
                        </span>
                      ) : value === 'Yes' || value === 'Yes (AI)' ? (
                        <span className="cmp__yes">
                          <span aria-hidden="true">✓</span> {value === 'Yes' ? t('cmp.included') : value}
                        </span>
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cmp__hint">{t('cmp.hint')}</p>
    </div>
  );
}
