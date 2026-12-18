import { Link } from 'react-router-dom';
import { PRODUCTS, formatRM } from '../data/products';
import { REVIEWS, REVIEWS_DISCLAIMER } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { HeroRobot, TechHighlightCard } from '../components/HeroRobot';
import { Rating } from '../components/Rating';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';
import type { IconName } from '../components/Icons';

const WHY_ITEMS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'target',
    title: 'Comparisons that make sense',
    text: 'One table, six categories, three models. Every spec is written in plain English, so you can decide in minutes — not evenings.',
  },
  {
    icon: 'sparkle',
    title: 'A matcher that explains itself',
    text: 'Our five-question Smart Model Matching shows you the best model for your life, and it tells you exactly why.',
  },
  {
    icon: 'book',
    title: 'Technology explained, not name-dropped',
    text: 'LiDAR, AI avoidance, auto-empty — every feature is explained with its real everyday benefit, for beginners and enthusiasts alike.',
  },
  {
    icon: 'shield',
    title: 'Honest by design',
    text: 'Clear prices, no invented specifications, and simulated reviews that are always labelled as simulated. What you read is what you get.',
  },
];

const BEST_FOR = [
  {
    productId: 'lite' as const,
    label: 'Best for Budget',
    why: 'Everyday cleaning with app control at a price that leaves your wallet smiling.',
  },
  {
    productId: 'pro' as const,
    label: 'Best for Smart Navigation',
    why: 'LiDAR mapping and obstacle avoidance for homes that need a robot with direction.',
  },
  {
    productId: 'ultra' as const,
    label: 'Best for Full Automation',
    why: 'Empties its own dust and cleans its own mop — the closest thing to hands-free.',
  },
];

export function Home() {
  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="kicker">DUOMI · Robot Vacuum Cleaners</p>
            <h1 id="hero-title">
              A Smarter Home Starts with <span className="hero__accent">DUOMI.</span>
            </h1>
            <p className="hero__slogan">Smart Cleaning, Better Living.</p>
            <p className="hero__intro">
              DUOMI brings effortless floor care to Malaysian homes. Three honest models, one clear
              question: how little do you want to think about cleaning? Browse, compare, and let our
              smart matcher find your perfect fit.
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn-primary btn-lg">
                Explore Products <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/compare" className="btn btn-accent btn-lg">
                <Icon name="columns" size={18} /> Compare Models
              </Link>
            </div>
            <ul className="hero__trust" aria-label="Why people choose DUOMI">
              <li>
                <Icon name="checkCircle" size={16} /> Transparent pricing
              </li>
              <li>
                <Icon name="checkCircle" size={16} /> Rule-based smart matching
              </li>
              <li>
                <Icon name="checkCircle" size={16} /> Plain-English tech guides
              </li>
            </ul>
          </div>
          <HeroRobot />
        </div>
      </section>

      {/* ------------------------------------------------ stats band */}
      <section className="stats" aria-label="DUOMI at a glance">
        <div className="container stats__grid">
          <div className="stats__item">
            <strong>3</strong>
            <span>honest models</span>
          </div>
          <div className="stats__item">
            <strong>5</strong>
            <span>questions to your match</span>
          </div>
          <div className="stats__item">
            <strong>6</strong>
            <span>technologies explained</span>
          </div>
          <div className="stats__item">
            <strong>0</strong>
            <span>subscriptions or hidden fees</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ featured products */}
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading
            center
            id="featured-title"
            kicker="The line-up"
            title="Three models. One home for each."
            lede="From fuss-free everyday cleaning to a fully automatic routine, there is a DUOMI sized to your life."
          />
          <div className="grid-3">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="section-cta">
            <Link to="/products" className="btn btn-outline">
              See all products <Icon name="arrowRight" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ tech highlights */}
      <section className="section section-alt" aria-labelledby="tech-title">
        <div className="container">
          <SectionHeading
            center
            id="tech-title"
            kicker="Smart technology"
            title="Brains you don't need to be an engineer to appreciate"
            lede="Under the bonnet lives genuinely clever tech. On the surface, it just means you vacuum less."
          />
          <div className="grid-3">
            <TechHighlightCard
              icon="map"
              title="LiDAR Navigation"
              text="A spinning laser draws a map of your home, so the robot cleans in tidy rows instead of wandering."
              to="/technology"
              linkLabel="How LiDAR works"
            />
            <TechHighlightCard
              icon="sparkle"
              title="AI Obstacle Avoidance"
              text="Cables, shoes, pet bowls — the ULTRA recognises everyday objects and steers around them."
              to="/technology"
              linkLabel="See it in action"
            />
            <TechHighlightCard
              icon="wifi"
              title="App Control"
              text="Start a clean from the office, set a schedule, or send the robot to one room. All from your phone."
              to="/technology"
              linkLabel="Meet the app"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ why choose */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading
            center
            id="why-title"
            kicker="Why DUOMI"
            title="Buying a robot vacuum shouldn't feel like homework"
            lede="We built DUOMI around the questions real shoppers ask — and we answer them honestly."
          />
          <div className="grid-4">
            {WHY_ITEMS.map((item) => (
              <div className="why-card" key={item.title}>
                <span className="why-card__icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ featured recommendations */}
      <section className="section section-alt" aria-labelledby="best-title">
        <div className="container">
          <SectionHeading
            center
            id="best-title"
            kicker="Featured recommendations"
            title="Not sure where to start? Start here."
            lede="Our editors' shorthand: each model has one job it does better than anyone."
          />
          <div className="grid-3">
            {BEST_FOR.map(({ productId, label, why }) => {
              const product = PRODUCTS.find((p) => p.id === productId)!;
              return (
                <Link to={`/products`} state={{ highlight: productId }} className="best-card" key={productId}>
                  <span className="best-card__label">{label}</span>
                  <div className={`best-card__media best-card__media--${product.accent}`}>
                    <Img src={product.image} alt={`${product.name} robot vacuum cleaner`} loading="lazy" />
                  </div>
                  <h3>{product.name}</h3>
                  <p>{why}</p>
                  <p className="best-card__price">
                    <strong>{formatRM(product.price)}</strong>
                    <span className="best-card__go">
                      See it <Icon name="arrowRight" size={14} />
                    </span>
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ review preview */}
      <section className="section" aria-labelledby="reviews-title">
        <div className="container">
          <SectionHeading
            center
            id="reviews-title"
            kicker="What people say"
            title="A peek at the reviews"
            lede="Real talk: these are simulated examples for our coursework project. But they show the kind of feedback a DUOMI would earn."
          />
          <div className="review-preview">
            {REVIEWS.slice(0, 2).map((review) => {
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
                    <strong>{review.author}</strong> · {review.location} · {product.name}
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p className="section-cta">
            <Link to="/reviews" className="btn btn-outline">
              See all recommendations &amp; reviews <Icon name="arrowRight" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ closing CTA */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>Not sure which DUOMI fits your home?</h2>
          <p>Answer five quick questions and get a clear recommendation — with the reasoning behind it.</p>
          <div className="cta-band__actions">
            <Link to="/compare" className="btn btn-accent btn-lg">
              Get My Recommendation
            </Link>
            <Link to="/support" className="btn btn-ghost-light btn-lg">
              Read the user guide
            </Link>
          </div>
          <p className="cta-band__note">
            <Icon name="info" size={14} /> {REVIEWS_DISCLAIMER}
          </p>
        </div>
      </section>
    </>
  );
}
