import { Link } from 'react-router-dom';
import { PRODUCTS, formatRM } from '../data/products';
import { REVIEWS, ratingSummary } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { Rating } from '../components/Rating';
import { SectionHeading } from '../components/SectionHeading';

const HOMES = [
  {
    productId: 'lite' as const,
    label: 'Small flat. Small budget.',
    reason:
      'You keep the floor clear and want it cleaned while you are at work. The LITE starts on schedule and covers up to 750 sq ft.',
  },
  {
    productId: 'pro' as const,
    label: 'Shoes here. Toys there.',
    reason:
      'You have several rooms, and there is always something on the floor. The PRO maps your home and steers around it all.',
  },
  {
    productId: 'ultra' as const,
    label: 'Lots of tiles. No free evenings.',
    reason:
      'You want the mopping done too, with as little effort as possible. The ULTRA vacuums, mops and cleans up after itself.',
  },
];

export function Reviews() {
  const summary = ratingSummary();

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">Recommendations and reviews</p>
          <h1>Find a home like yours, and see which model fits it</h1>
          <p className="page-head__lede">
            Three quick recommendations for three kinds of home — then what owners say about
            living with each model.
          </p>
        </div>
      </header>

      {/* ------------------------------------------------ recommended products */}
      <section className="section" aria-labelledby="recs-title">
        <div className="container">
          <SectionHeading
            center
            id="recs-title"
            kicker="Recommended for you"
            title="Find a home like yours"
            lede="Not a ranking — a shortcut. Each Duomi wins its own kind of home."
          />
          <div className="grid-3">
            {HOMES.map(({ productId, label, reason }) => {
              const product = PRODUCTS.find((p) => p.id === productId)!;
              return (
                <div className="reco" key={productId}>
                  <div className="reco__head">
                    <span className="reco__label">{label}</span>
                  </div>
                  <ProductCard product={product} />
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
            lede="Averages across all customer reviews."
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
                    Based on {data.count} review{data.count === 1 ? '' : 's'}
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
            title="Homes that already run on Duomi"
            lede="Different floors, different routines — one robot per home."
          />
          <div className="grid-3">
            {REVIEWS.map((review) => {
              const product = PRODUCTS.find((p) => p.id === review.productId)!;
              return (
                <figure className="review-card" key={review.id}>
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
            <h3>Seen enough?</h3>
            <p>Add a model to your cart, or let Smart Model Matching double-check your choice.</p>
            <div className="review-cta__actions">
              <Link to="/products" className="btn btn-primary">
                Browse products
              </Link>
              <Link to="/compare" className="btn btn-accent">
                Get my recommendation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
