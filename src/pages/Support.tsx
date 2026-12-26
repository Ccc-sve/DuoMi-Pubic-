import { Link } from 'react-router-dom';
import { FAQS } from '../data/faqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { SectionHeading } from '../components/SectionHeading';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';
import { sectionLink } from '../components/ScrollToTop';

const BANNER_IMAGE = './images/support-underside.png';

const SETUP_STEPS = [
  {
    image: './images/support-step-1.png',
    alt: 'Placing the charging dock against a wall',
    title: 'Place the dock.',
    text: 'Find a spot against a wall, with open space on both sides.',
  },
  {
    image: './images/support-step-2.png',
    alt: 'The robot charging on its dock',
    title: 'Charge the robot.',
    text: 'Plug in the dock and park your Duomi on it to charge.',
  },
  {
    image: './images/support-step-3.png',
    alt: 'A clear floor with cables tidied away',
    title: 'Clear the floor.',
    text: 'Move cables, socks and small objects out of the way.',
  },
  {
    image: './images/support-step-4.png',
    alt: 'Pairing the robot with the app on a phone',
    title: 'Connect the app.',
    text: 'Download the Duomi app and pair it over your home Wi-Fi.',
  },
  {
    image: './images/support-step-5.png',
    alt: 'The robot running its first clean',
    title: 'Run the first clean.',
    text: 'Let the robot explore and learn the layout of your home.',
  },
  {
    image: './images/support-step-6.png',
    alt: 'Setting a cleaning schedule in the app',
    title: 'Set a schedule.',
    text: 'Pick the days and times that suit your week — Duomi starts by itself.',
  },
];

export function Support() {
  return (
    <>
      <header
        className="page-head page-head--image"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 21, 38, 0.78), rgba(7, 21, 38, 0.78)), url(${BANNER_IMAGE})`,
        }}
      >
        <div className="container">
          <p className="kicker kicker--light">Support</p>
          <h1>We are here to help</h1>
          <p className="page-head__lede">
            A six-step setup, a maintenance-friendly guide, answers to common questions and a
            warranty that is easy to understand.
          </p>
        </div>
      </header>

      {/* ------------------------------------------------ user guide */}
      <section className="section" aria-labelledby="user-guide">
        <div className="container">
          <SectionHeading
            center
            id="user-guide"
            kicker="Set it up"
            title="Get started in six steps"
            lede="From unboxing to the first scheduled clean — about fifteen minutes."
          />
          <div className="guide-grid">
            {SETUP_STEPS.map((step, index) => (
              <article className="guide-card" key={step.title}>
                <span className="guide-card__icon" aria-hidden="true">
                  {index + 1}
                </span>
                <div className="guide-card__media">
                  <Img src={step.image} alt={step.alt} loading="lazy" />
                </div>
                <h3>{step.title}</h3>
                <p className="guide-card__intro">{step.text}</p>
              </article>
            ))}
          </div>

          <div className="photo-strip" role="group" aria-label="Real Duomis, up close">
            <figure className="photo-strip__item">
              <img
                src="./images/photo-dock.jpg"
                alt="A real robot vacuum cleaner resting on its charging dock"
                loading="lazy"
              />
              <figcaption>
                A robot vacuum on its charging dock. Photo:{' '}
                <a href="https://www.flickr.com/people/16105436@N00" target="_blank" rel="noreferrer">
                  Kai Hendry
                </a>{' '}
                ·{' '}
                <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
                  CC BY 2.0
                </a>{' '}
                · via Wikimedia Commons
              </figcaption>
            </figure>
            <figure className="photo-strip__item">
              <img
                src="./images/photo-underside.jpg"
                alt="The underside of a real robot vacuum showing the brushes and filter area"
                loading="lazy"
              />
              <figcaption>
                The brushes and filter area under a robot vacuum. Photo:{' '}
                <a href="https://commons.wikimedia.org/wiki/User:Piperpet" target="_blank" rel="noreferrer">
                  Piperpet
                </a>{' '}
                ·{' '}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
                  CC BY-SA 4.0
                </a>{' '}
                · via Wikimedia Commons
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ FAQ */}
      <section className="section section-alt" aria-labelledby="faq">
        <div className="container container--narrow">
          <SectionHeading
            center
            id="faq"
            kicker="Questions and answers"
            title="Questions we hear the most"
            lede="Tap a question to open the answer. Still stuck? Use the contact form on the About us and contact page."
          />
          <FAQAccordion items={FAQS} defaultOpenId="what-is-duomi" />
        </div>
      </section>

      {/* ------------------------------------------------ warranty */}
      <section className="section" aria-labelledby="warranty">
        <div className="container">
          <SectionHeading
            center
            id="warranty"
            kicker="Warranty"
            title="Covered, in plain words"
            lede="Coverage starts on the day of delivery."
          />
          <div className="grid-3">
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="shield" size={22} />
              </span>
              <h3>24 months — robot</h3>
              <p>
                The robot is covered against manufacturing defects for 24 months from the day of
                delivery.
              </p>
            </div>
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="zap" size={22} />
              </span>
              <h3>12 months — battery</h3>
              <p>The battery is covered for 12 months from the day of delivery.</p>
            </div>
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="refresh" size={22} />
              </span>
              <h3>30 days — wear parts</h3>
              <p>Mop pads, brushes and other wear parts are covered for 30 days.</p>
            </div>
          </div>
          <div className="grid-2 warranty-extra">
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="message" size={22} />
              </span>
              <h3>How to claim</h3>
              <p>
                Contact us with your model number and proof of purchase, and we will arrange a
                repair, replacement or refund.
              </p>
            </div>
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="checkCircle" size={22} />
              </span>
              <h3>Your rights</h3>
              <p>
                These terms add to — and never reduce — your rights under consumer law.
              </p>
            </div>
          </div>
          <p className="support-cta">
            <Icon name="message" size={18} />
            Still stuck?
            <Link {...sectionLink('/about', 'contact')} className="btn btn-outline btn-sm">
              Contact us
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
