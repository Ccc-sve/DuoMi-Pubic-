import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { REVIEWS } from '../data/reviews';
import { ProductCard } from '../components/ProductCard';
import { SectionHeading } from '../components/SectionHeading';
import { Rating } from '../components/Rating';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';

const HERO_IMAGE = './images/hero-cover.jpg';

const NO_HOMEWORK = [
  {
    image: './images/home-words.png',
    alt: 'A Duomi robot vacuum with the words "LiDAR, in a few words" beside it',
    title: 'LiDAR, in a few words.',
    text: 'The smart parts, explained in plain language — so you know what you are paying for.',
  },
  {
    image: './images/home-table.png',
    alt: 'A single comparison table listing every Duomi model',
    title: 'One table.',
    text: 'Every model, every spec, side by side. No tabs, no hunting, no fine print.',
  },
  {
    image: './images/home-questions.png',
    alt: 'A five-question questionnaire matching you to a Duomi model',
    title: 'Five questions.',
    text: 'Answer five quick questions and get a clear recommendation, with the reasoning.',
  },
];

const STEPS = [
  {
    title: 'See every model in one table.',
    text: 'Prices, features and what each model does best — all in one place.',
  },
  {
    title: 'Compare side by side.',
    text: 'The details that matter, next to each other, so nothing is missed.',
  },
  {
    title: 'Choose with confidence.',
    text: 'A clear pick for your home and budget — then straight to the cart.',
  },
];

export function Home() {
  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section
        className="hero hero--cover"
        aria-labelledby="hero-title"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 21, 38, 0.8), rgba(7, 21, 38, 0.8)), url(${HERO_IMAGE})`,
        }}
      >
        <div className="container">
          <div className="hero__box">
            <p className="kicker kicker--light">Clean floors. Free evenings.</p>
            <h1 id="hero-title">A smarter home starts with Duomi.</h1>
            <p className="hero__lede">Find the model that fits your home and your budget.</p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn-accent btn-lg">
                Our products <Icon name="arrowRight" size={18} />
              </Link>
              <Link to="/compare" className="btn btn-ghost-light btn-lg">
                <Icon name="columns" size={18} /> Compare models
              </Link>
            </div>
            <ul className="hero__trust" aria-label="Why people choose Duomi">
              <li>
                <Icon name="checkCircle" size={16} /> Three robot vacuums, from RM499
              </li>
              <li>
                <Icon name="checkCircle" size={16} /> Find yours in five questions
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ stats band */}
      <section className="stats" aria-label="Duomi at a glance">
        <div className="container stats__grid">
          <div className="stats__item">
            <strong>3</strong>
            <span>robot vacuums</span>
          </div>
          <div className="stats__item">
            <strong>5</strong>
            <span>questions to your match</span>
          </div>
          <div className="stats__item">
            <strong>7</strong>
            <span>features explained</span>
          </div>
          <div className="stats__item">
            <strong>0</strong>
            <span>subscriptions or hidden fees</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ no homework */}
      <section className="section" aria-labelledby="nohw-title">
        <div className="container">
          <SectionHeading
            center
            id="nohw-title"
            kicker="No homework needed."
            title="Smart cleaning, made simple."
            lede="We do the research so you do not have to — and we keep every explanation short."
          />
          <div className="grid-3">
            {NO_HOMEWORK.map((card) => (
              <div className="home-tile" key={card.title}>
                <div className="home-tile__media">
                  <Img src={card.image} alt={card.alt} loading="lazy" />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ featured products */}
      <section className="section section-alt" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading
            center
            id="featured-title"
            kicker="The line-up"
            title="How much help would you like?"
            lede="Three models, three levels of hands-off. Pick the one that fits your week."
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

      {/* ------------------------------------------------ three steps */}
      <section className="section" aria-labelledby="steps-title">
        <div className="container steps__grid">
          <div className="steps__media">
            <Img
              src="./images/home-tablet.jpg"
              alt="Someone comparing Duomi models on a tablet"
              loading="lazy"
            />
          </div>
          <div>
            <SectionHeading
              id="steps-title"
              kicker="Three steps to the right one."
              title="Comparing should be the easy part."
              lede="No jargon, no guesswork — just three simple steps."
            />
            <ol className="steps__list">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="steps__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/compare" className="btn btn-primary">
              Compare models <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ promos */}
      <section className="section section-alt" aria-label="More from Duomi">
        <div className="container grid-2">
          <div className="promo-card">
            <div className="promo-card__media">
              <Img
                src="./images/home-long-day.jpg"
                alt="A Duomi robot vacuum cleaning a home at the end of a long day"
                loading="lazy"
              />
            </div>
            <div className="promo-card__body">
              <h3>Long day?</h3>
              <p>Set a schedule and let Duomi clean while you are out. You come home to tidy floors.</p>
              <Link to="/support" className="btn btn-outline btn-sm">
                See the user guide
              </Link>
            </div>
          </div>
          <div className="promo-card">
            <div className="promo-card__media">
              <Img
                src="./images/home-owner.jpg"
                alt="A Duomi owner relaxing while the robot vacuum works"
                loading="lazy"
              />
            </div>
            <div className="promo-card__body">
              <h3>Already have a Duomi?</h3>
              <p>Find the user guide, a maintenance schedule, fault codes and warranty answers.</p>
              <Link to="/support" className="btn btn-outline btn-sm">
                Get help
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
            kicker="What people say"
            title="Homes like yours"
            lede="Real households, real routines — here is how Duomi fits into them."
          />
          <div className="review-preview">
            {REVIEWS.slice(0, 2).map((review) => {
              const product = PRODUCTS.find((p) => p.id === review.productId)!;
              return (
                <figure className="review-card" key={review.id}>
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
              See all recommendations and reviews <Icon name="arrowRight" size={16} />
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------ closing CTA */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>Not sure which Duomi fits your home?</h2>
          <p>Answer five quick questions and get a clear recommendation — with the reasoning behind it.</p>
          <div className="cta-band__actions">
            <Link to="/compare" className="btn btn-accent btn-lg">
              Get my recommendation
            </Link>
            <Link to="/products" className="btn btn-ghost-light btn-lg">
              Browse all products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
