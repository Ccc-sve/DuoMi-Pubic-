import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { PRODUCTS } from '../data/products';
import { REVIEWS } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { Rating } from '../components/Rating';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';

const HERO_IMAGE = './images/hero-cover.jpg';

const NO_HOMEWORK = [
  { image: './images/home-words.png', titleKey: 'home.nohw.1t', textKey: 'home.nohw.1p' },
  { image: './images/home-table.png', titleKey: 'home.nohw.2t', textKey: 'home.nohw.2p' },
  { image: './images/home-questions.png', titleKey: 'home.nohw.3t', textKey: 'home.nohw.3p' },
];

export function Home() {
  const { t } = useI18n();
  // Absolute URL for the CSS variable: relative URL() inside an external
  // stylesheet resolves against the CSS file, not the page.
  const heroImageUrl = new URL(HERO_IMAGE, document.baseURI).href;

  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section
        className="hero hero--cover"
        aria-labelledby="hero-title"
        style={{ '--hero-image': `url("${heroImageUrl}")` } as CSSProperties}
      >
        <div className="container">
          <div className="hero__box">
            <p className="kicker kicker--light">{t('home.hero.kicker')}</p>
            <h1 id="hero-title">{t('home.hero.title')}</h1>
            <p className="hero__lede">{t('home.hero.lede')}</p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn-accent btn-lg">
                {t('home.hero.ctaProducts')} <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/compare" className="btn btn-ghost-light btn-lg">
                <Icon name="columns" size={18} /> {t('home.hero.ctaCompare')}
              </Link>
            </div>
            <ul className="hero__trust" aria-label={t('home.hero.lede')}>
              <li>
                <Icon name="checkCircle" size={16} /> {t('home.hero.trust1')}
              </li>
              <li>
                <Icon name="checkCircle" size={16} /> {t('home.hero.trust2')}
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ stats band */}
      <section className="stats" aria-label={t('home.hero.title')}>
        <div className="container stats__grid">
          <div className="stats__item">
            <strong>{t('home.stats.1n')}</strong>
            <span>{t('home.stats.1t')}</span>
          </div>
          <div className="stats__item">
            <strong>{t('home.stats.2n')}</strong>
            <span>{t('home.stats.2t')}</span>
          </div>
          <div className="stats__item">
            <strong>{t('home.stats.3n')}</strong>
            <span>{t('home.stats.3t')}</span>
          </div>
          <div className="stats__item">
            <strong>{t('home.stats.4n')}</strong>
            <span>{t('home.stats.4t')}</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ no homework */}
      <section className="section" aria-labelledby="nohw-title">
        <div className="container">
          <SectionHeading
            center
            id="nohw-title"
            kicker={t('home.nohw.kicker')}
            title={t('home.nohw.title')}
            lede={t('home.nohw.lede')}
          />
          <div className="grid-3">
            {NO_HOMEWORK.map((card) => (
              <div className="home-tile" key={card.titleKey}>
                <div className="home-tile__media">
                  <Img src={card.image} alt={t(card.titleKey)} loading="lazy" />
                </div>
                <h3>{t(card.titleKey)}</h3>
                <p>{t(card.textKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ featured products */}
      <section className="section section-alt cards-accented" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading
            center
            id="featured-title"
            kicker={t('home.lineup.kicker')}
            title={t('home.lineup.title')}
            lede={t('home.lineup.lede')}
          />
          <div className="grid-3">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="section-cta">
            <Link to="/products" className="btn btn-outline">
              {t('home.seeAll')} <Icon name="arrowRight" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ three steps */}
      <section className="section" aria-labelledby="steps-title">
        <div className="container steps__grid">
          <div className="steps__media">
            <Img src="./images/home-tablet.jpg" alt={t('home.steps.title')} loading="lazy" />
          </div>
          <div>
            <SectionHeading
              id="steps-title"
              kicker={t('home.steps.kicker')}
              title={t('home.steps.title')}
              lede={t('home.steps.lede')}
            />
            <ol className="steps__list">
              {[1, 2, 3].map((step) => (
                <li key={step}>
                  <span className="steps__num" aria-hidden="true">
                    {step}
                  </span>
                  <div>
                    <h3>{t(`home.steps.${step}t`)}</h3>
                    <p>{t(`home.steps.${step}p`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/compare" className="btn btn-primary">
              {t('home.steps.cta')} <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ promos */}
      <section className="section section-alt" aria-label={t('footer.learn')}>
        <div className="container grid-2">
          <div className="promo-card">
            <div className="promo-card__media">
              <Img src="./images/home-long-day.jpg" alt={t('home.promo.longDay.title')} loading="lazy" />
            </div>
            <div className="promo-card__body">
              <h3>{t('home.promo.longDay.title')}</h3>
              <p>{t('home.promo.longDay.text')}</p>
              <Link to="/support" className="btn btn-outline btn-sm">
                {t('home.promo.longDay.cta')}
              </Link>
            </div>
          </div>
          <div className="promo-card">
            <div className="promo-card__media">
              <Img src="./images/home-owner.jpg" alt={t('home.promo.owner.title')} loading="lazy" />
            </div>
            <div className="promo-card__body">
              <h3>{t('home.promo.owner.title')}</h3>
              <p>{t('home.promo.owner.text')}</p>
              <Link to="/support" className="btn btn-outline btn-sm">
                {t('home.promo.owner.cta')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ review preview */}
      <section className="section" aria-labelledby="reviews-title">
        <div className="container">
          <SectionHeading
            center
            id="reviews-title"
            kicker={t('home.reviews.kicker')}
            title={t('home.reviews.title')}
            lede={t('home.reviews.lede')}
          />
          <div className="review-preview">
            {REVIEWS.slice(0, 2).map((review) => {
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
                    {t(`review.${review.id}.location`)} · {product.name}
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p className="section-cta">
            <Link to="/reviews" className="btn btn-outline">
              {t('home.seeAllReviews')} <Icon name="arrowRight" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ closing CTA */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>{t('home.cta.title')}</h2>
          <p>{t('home.cta.text')}</p>
          <div className="cta-band__actions">
            <Link to="/compare" className="btn btn-accent btn-lg">
              {t('home.cta.match')}
            </Link>
            <Link to="/products" className="btn btn-ghost-light btn-lg">
              {t('home.cta.browse')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
