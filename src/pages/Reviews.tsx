import { Link } from 'react-router-dom';
import { PRODUCTS, formatRM } from '../data/products';
import { REVIEWS, ratingSummary } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { Rating } from '../components/Rating';
import { SectionHeading } from '../components/SectionHeading';
import { useI18n } from '../i18n';

const HOMES = [
  { productId: 'lite' as const, labelKey: 'reviews.homes.lite.label', reasonKey: 'reviews.homes.lite.reason' },
  { productId: 'pro' as const, labelKey: 'reviews.homes.pro.label', reasonKey: 'reviews.homes.pro.reason' },
  { productId: 'ultra' as const, labelKey: 'reviews.homes.ultra.label', reasonKey: 'reviews.homes.ultra.reason' },
];

export function Reviews() {
  const { t } = useI18n();
  const summary = ratingSummary();

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">{t('reviews.kicker')}</p>
          <h1>{t('reviews.title')}</h1>
          <p className="page-head__lede">{t('reviews.lede')}</p>
        </div>
      </header>

      <div className="page-tint page-tint--blue">
      {/* ------------------------------------------------ recommended products */}
      <section className="section" aria-labelledby="recs-title">
        <div className="container">
          <SectionHeading
            center
            id="recs-title"
            kicker={t('reviews.recs.kicker')}
            title={t('reviews.recs.title')}
            lede={t('reviews.recs.lede')}
          />
          <div className="grid-3">
            {HOMES.map(({ productId, labelKey, reasonKey }) => {
              const product = PRODUCTS.find((p) => p.id === productId)!;
              return (
                <div className="reco" key={productId}>
                  <div className="reco__head">
                    <span className="reco__label">{t(labelKey)}</span>
                  </div>
                  <ProductCard product={product} />
                  <p className="reco__reason">{t(reasonKey)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ rating summary */}
      <section className="section section-alt" aria-labelledby="ratings-title">
        <div className="container">
          <SectionHeading
            center
            id="ratings-title"
            kicker={t('reviews.ratings.kicker')}
            title={t('reviews.ratings.title')}
            lede={t('reviews.ratings.lede')}
          />
          <div className="grid-3">
            {PRODUCTS.map((product) => {
              const data = summary[product.id] ?? { average: 0, count: 0 };
              return (
                <div className="rating-card" key={product.id}>
                  <h3>{product.name}</h3>
                  <p className="rating-card__score">
                    <strong>{data.average.toFixed(1)}</strong>
                    <span> / 5</span>
                  </p>
                  <Rating value={data.average} />
                  <p className="rating-card__count">
                    {t('reviews.ratings.basedOn', { count: data.count })}
                  </p>
                  <p className="rating-card__price">{formatRM(product.price)}</p>
                  <Link
                    to="/products"
                    state={{ highlight: product.id }}
                    className="btn btn-outline btn-sm"
                    aria-label={t('reviews.ratings.viewAria', { name: product.name })}
                  >
                    {t('reviews.ratings.view')}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ review cards */}
      <section className="section" aria-labelledby="customer-title">
        <div className="container">
          <SectionHeading
            center
            id="customer-title"
            kicker={t('reviews.cards.kicker')}
            title={t('reviews.cards.title')}
            lede={t('reviews.cards.lede')}
          />
          <div className="grid-3">
            {REVIEWS.map((review) => {
              const product = PRODUCTS.find((p) => p.id === review.productId)!;
              return (
                <figure className="review-card" key={review.id}>
                  <Rating value={review.rating} />
                  <blockquote>
                    <p className="review-card__title">“{t(`review.${review.id}.title`)}”</p>
                    <p>{t(`review.${review.id}.text`)}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{t(`review.${review.id}.author`)}</strong> ·{' '}
                    {t(`review.${review.id}.location`)}
                    <span className="review-card__model">
                      {t('reviews.owns')}{' '}
                      <Link to="/products" state={{ highlight: product.id }}>{product.name}</Link>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="review-cta">
            <h3>{t('reviews.cta.title')}</h3>
            <p>{t('reviews.cta.text')}</p>
            <div className="review-cta__actions">
              <Link to="/products" className="btn btn-primary">
                {t('reviews.cta.browse')}
              </Link>
              <Link to="/compare" className="btn btn-accent">
                {t('reviews.cta.match')}
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
