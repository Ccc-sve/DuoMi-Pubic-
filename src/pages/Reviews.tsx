import { Link } from 'react-router-dom';
import { PRODUCTS, formatRM } from '../data/products';
import { REVIEWS, REVIEWS_DISCLAIMER, ratingSummary } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { Rating } from '../components/Rating';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icons';

const BEST_OF = [
  {
    productId: 'lite' as const,
    label: 'Best for Budget',
    reason:
      'If you want dependable everyday cleaning without a big commitment, the LITE delivers the essentials — app control included — at the friendliest price in the range.',
  },
  {
    productId: 'pro' as const,
    label: 'Best for Smart Navigation',
    reason:
      'Homes with furniture, cables and curious pets reward the PRO: LiDAR mapping cleans in tidy rows, and obstacle avoidance means far fewer rescues.',
  },
  {
    productId: 'ultra' as const,
    label: 'Best for Full Automation',
    reason:
      'For busy households that want cleaning to simply happen, the ULTRA empties its own dust and cleans its own mop — your only job is the occasional top-up.',
  },
];

export function Reviews() {
  const summary = ratingSummary();

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">Recommendations &amp; Reviews</p>
          <h1>What to buy, and what people say</h1>
          <p className="page-head__lede">
            Three clear recommendations for three kinds of home — followed by the honest fine
            print: every review below is a simulated example for our coursework project.
          </p>
        </div>
      </header>

      <section className="notice-band" aria-label="Honesty note">
        <div className="container notice-band__inner">
          <Icon name="alert" size={20} />
          <p>
            <strong>Full transparency:</strong> {REVIEWS_DISCLAIMER} The ratings shown on product
            cards are illustrative averages of those simulated reviews.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ recommended products */}
      <section className="section" aria-labelledby="recs-title">
        <div className="container">
          <SectionHeading
            center
            id="recs-title"
            kicker="Our picks"
            title="Recommended for you, by need"
            lede="Not a ranking — a shortcut. Each DUOMI wins its own category."
          />
          <div className="grid-3">
            {BEST_OF.map(({ productId, label, reason }) => {
              const product = PRODUCTS.find((p) => p.id === productId)!;
              return (
                <div className="reco" key={productId}>
                  <div className="reco__head">
                    <span className="reco__label">
                      <span aria-hidden="true">★</span> {label}
                    </span>
                    <Link
                      to="/compare"
                      className="reco__link"
                      aria-label={`Compare ${product.name} with the other models`}
                    >
                      Compare <Icon name="arrowRight" size={14} />
                    </Link>
                  </div>
                  <ProductCard product={product} badge={label} />
                  <p className="reco__reason">{reason}</p>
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
            kicker="At a glance"
            title="Product ratings"
            lede="Illustrative averages calculated from the simulated reviews below."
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
                    Based on {data.count} simulated review{data.count === 1 ? '' : 's'}
                  </p>
                  <p className="rating-card__price">{formatRM(product.price)}</p>
                  <Link
                    to="/products"
                    state={{ highlight: product.id }}
                    className="btn btn-outline btn-sm"
                    aria-label={`View product: ${product.name}`}
                  >
                    View product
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
            kicker="Customer reviews"
            title="Reviews from (imaginary) DUOMI owners"
            lede="Written to demonstrate how a reviews section works — treat them as examples, not endorsements."
          />
          <div className="grid-3">
            {REVIEWS.map((review) => {
              const product = PRODUCTS.find((p) => p.id === review.productId)!;
              return (
                <figure className="review-card" key={review.id}>
                  <span className="chip chip--simulated">Simulated example</span>
                  <Rating value={review.rating} />
                  <blockquote>
                    <p className="review-card__title">“{review.title}”</p>
                    <p>{review.text}</p>
                  </blockquote>
                  <figcaption>
                    <strong>{review.author}</strong> · {review.location}
                    <span className="review-card__model">
                      Owns: <Link to="/products" state={{ highlight: product.id }}>{product.name}</Link>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="review-cta">
            <h3>Found a model you like?</h3>
            <p>Add it to your cart, or let Smart Model Matching double-check your choice.</p>
            <div className="review-cta__actions">
              <Link to="/products" className="btn btn-primary">
                Browse products
              </Link>
              <Link to="/compare" className="btn btn-accent">
                Get My Recommendation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
