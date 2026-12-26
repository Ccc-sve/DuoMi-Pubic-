import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FEATURE_FILTERS, PRICE_FILTERS, PRODUCTS } from '../data/products';
import { filterProducts } from '../utils/filterProducts';
import { ProductCard } from '../components/ProductCard';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';

const BANNER_IMAGE = './images/products-banner.jpg';

export function Products() {
  const { t } = useI18n();
  const [search, setSearch] = useState('');
  const [price, setPrice] = useState('all');
  const [features, setFeatures] = useState<string[]>([]);
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const location = useLocation();

  // Links from other pages send `state.highlight` ("view this model"):
  // scroll to the card and flash it briefly so it is easy to find.
  useEffect(() => {
    const target = (location.state as { highlight?: string } | null)?.highlight;
    if (!target) return;
    setHighlightId(target);
    const timer = window.setTimeout(() => {
      document
        .getElementById(`product-${target}`)
        ?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }, 120);
    const clear = window.setTimeout(() => setHighlightId(null), 2600);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(clear);
    };
  }, [location.state]);

  const toggleFeature = (id: string) => {
    setFeatures((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  };

  const clearAll = () => {
    setSearch('');
    setPrice('all');
    setFeatures([]);
  };

  const results = useMemo(
    () => filterProducts(PRODUCTS, { search, price, features }),
    [search, price, features]
  );

  const activeFilterCount =
    (price !== 'all' ? 1 : 0) + features.length + (search.trim() ? 1 : 0);

  return (
    <>
      <header
        className="page-head page-head--image"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 21, 38, 0.78), rgba(7, 21, 38, 0.78)), url(${BANNER_IMAGE})`,
        }}
      >
        <div className="container">
          <p className="kicker kicker--light">{t('products.kicker')}</p>
          <h1>{t('products.title')}</h1>
          <p className="page-head__lede">{t('products.lede')}</p>
        </div>
      </header>

      <div className="page-tint page-tint--blue">
      <section className="section cards-accented" aria-label={t('products.title')}>
        <div className="container products__layout">
          <aside className="products__filters" aria-label={t('products.filters')}>
            <div className="filters__head">
              <h2>
                <Icon name="sliders" size={18} /> {t('products.filters')}
              </h2>
              {activeFilterCount > 0 && (
                <button type="button" className="filters__clear" onClick={clearAll}>
                  {t('products.clearAll', { count: activeFilterCount })}
                </button>
              )}
            </div>

            <div className="filter-group">
              <label htmlFor="product-search" className="filter-label">
                {t('products.search')}
              </label>
              <div className="search-box">
                <Icon name="search" size={18} />
                <input
                  id="product-search"
                  type="search"
                  placeholder={t('products.searchPlaceholder')}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>

            <fieldset className="filter-group">
              <legend className="filter-label">{t('products.budget')}</legend>
              <div className="filter-options">
                {PRICE_FILTERS.map((option) => (
                  <label key={option.id} className="filter-option">
                    <input
                      type="radio"
                      name="price"
                      value={option.id}
                      checked={price === option.id}
                      onChange={() => setPrice(option.id)}
                    />
                    <span>{t(option.label)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="filter-group">
              <legend className="filter-label">{t('products.mustHave')}</legend>
              <div className="filter-options">
                {FEATURE_FILTERS.map((option) => (
                  <label key={option.id} className="filter-option">
                    <input
                      type="checkbox"
                      value={option.id}
                      checked={features.includes(option.id)}
                      onChange={() => toggleFeature(option.id)}
                    />
                    <span>{t(option.label)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </aside>

          <div className="products__results">
            <p className="results-count" aria-live="polite">
              {activeFilterCount > 0
                ? t('products.showingFiltered', { shown: results.length, total: PRODUCTS.length })
                : t('products.showing', { shown: results.length, total: PRODUCTS.length })}
            </p>

            {results.length > 0 ? (
              <div className="grid-3 grid-3--products">
                {results.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    highlighted={highlightId === product.id}
                  />
                ))}
              </div>
            ) : (
              <div className="products__empty">
                <span className="products__empty-icon">
                  <Icon name="search" size={34} />
                </span>
                <h2>{t('products.emptyTitle')}</h2>
                <p>{t('products.emptyText')}</p>
                <button type="button" className="btn btn-primary" onClick={clearAll}>
                  <Icon name="refresh" size={16} /> {t('products.reset')}
                </button>
              </div>
            )}

            <p className="products__delivery">
              <Icon name="info" size={15} />
              {t('products.delivery')}
            </p>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
