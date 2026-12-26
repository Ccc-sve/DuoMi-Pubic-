import { useState } from 'react';
import type { FormEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icons';

const BANNER_IMAGE = './images/hero-cover.jpg';

const AUDIENCES = [
  {
    icon: 'home' as const,
    title: 'Busy homes',
    text: 'Your days are full. You want clean floors at a fair price, without hours of research. We start with the price and explain the rest in plain words.',
  },
  {
    icon: 'lightbulb' as const,
    title: 'Curious minds',
    text: 'You love the details. You already own a robot, or you follow smart-home technology. We give you full specifications, clear steps and a maintenance schedule.',
  },
];

const TOPICS = [
  'Choosing a model',
  'Order and delivery',
  'Spare parts',
  'Warranty',
  'Something else',
];

const MODELS = [
  'Not sure yet',
  'Duomi LITE (DM-L1)',
  'Duomi PRO (DM-P1)',
  'Duomi ULTRA (DM-U1)',
];

/* ------------------------------------------------------------------ */
/* Contact form                                                         */
/* ------------------------------------------------------------------ */

interface ContactState {
  name: string;
  email: string;
  model: string;
  topic: string;
  message: string;
}

type ContactErrors = Partial<Record<'name' | 'email' | 'topic' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AboutContact() {
  const [form, setForm] = useState<ContactState>({
    name: '',
    email: '',
    model: '',
    topic: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof ContactState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address, e.g. you@example.com.';
    }
    if (!form.topic) {
      next.topic = 'Please choose what your message is about.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please tell us a little more (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setSubmitted(Object.keys(next).length === 0);
  };

  const resetForm = () => {
    setForm({ name: '', email: '', model: '', topic: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <header
        className="page-head page-head--image"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 21, 38, 0.78), rgba(7, 21, 38, 0.78)), url(${BANNER_IMAGE})`,
        }}
      >
        <div className="container">
          <p className="kicker kicker--light">About us and contact</p>
          <h1>Who we are, and how to reach us</h1>
          <p className="page-head__lede">
            One simple place to browse, compare and shop for robot vacuum cleaners.
          </p>
        </div>
      </header>

      {/* ------------------------------------------------ brand story */}
      <section className="section" aria-labelledby="about-title">
        <div className="container about__grid">
          <div>
            <SectionHeading
              id="about-title"
              kicker="About Duomi"
              title="Choosing should be easy too."
              lede="Duomi is an online shop for robot vacuum cleaners. Many people find it hard to choose one — the technology is new to them, prices are hard to compare, and searching takes time. So we put everything in one simple place. Browse the products, check the specifications and shop with confidence."
            />
          </div>
          <div className="about__story card">
            <h3>Why we do it</h3>
            <p>
              Buying smart-home tech should not feel like homework. We keep every page short,
              honest and useful: real prices, real specifications, and clear comparisons.
            </p>
            <p>
              And when you own a Duomi, we stay useful — with a user guide, a maintenance
              schedule, fault codes and a warranty written in plain words.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ audiences */}
      <section className="section section-alt" aria-labelledby="audiences-title">
        <div className="container">
          <SectionHeading
            center
            id="audiences-title"
            kicker="Made for you"
            title="Made for busy homes and curious minds"
            lede="Whoever you are, we start from your questions."
          />
          <div className="grid-2">
            {AUDIENCES.map((audience) => (
              <div className="vm-card" key={audience.title}>
                <span className="vm-card__icon">
                  <Icon name={audience.icon} size={26} />
                </span>
                <h3>{audience.title}</h3>
                <p>{audience.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ contact */}
      <section className="section" aria-labelledby="contact">
        <div className="container contact__grid">
          <div>
            <SectionHeading
              id="contact"
              kicker="Talk to us"
              title="Tell us what you need, and we will point you to the right person"
              lede="Questions about a model, an order or a spare part? Send us a message."
            />
            <address className="contact__details">
              <p className="contact__line">
                <Icon name="map" size={18} />
                Level 8, Menara Duomi, Jalan Contoh, 50000 Kuala Lumpur, Malaysia
              </p>
              <p className="contact__line">
                <Icon name="message" size={18} />
                <a href="mailto:hello@duomi.com">hello@duomi.com</a>
              </p>
              <p className="contact__line">
                <Icon name="phone" size={18} />
                <a href="tel:+60301234567">+60 3-0123 4567</a>
              </p>
            </address>
          </div>

          {submitted ? (
            <div className="form-success" role="status" aria-live="polite">
              <span className="form-success__icon">
                <Icon name="checkCircle" size={40} />
              </span>
              <h3>Message sent!</h3>
              <p>
                Thanks, <strong>{form.name.trim()}</strong>. Your message is on its way — we will
                get back to you within two working days.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetForm}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form card" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="ct-name">Your name</label>
                <input
                  id="ct-name"
                  className="input"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Nurul Aisyah"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'ct-name-error' : undefined}
                />
                {errors.name && (
                  <p id="ct-name-error" className="field-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ct-email">Email address</label>
                <input
                  id="ct-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'ct-email-error' : undefined}
                />
                {errors.email && (
                  <p id="ct-email-error" className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ct-model">Your model (optional)</label>
                <select
                  id="ct-model"
                  className="input"
                  value={form.model}
                  onChange={(e) => update('model', e.target.value)}
                >
                  <option value="">Choose a model…</option>
                  {MODELS.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="ct-topic">What is it about?</label>
                <select
                  id="ct-topic"
                  className="input"
                  value={form.topic}
                  onChange={(e) => update('topic', e.target.value)}
                  aria-invalid={errors.topic ? true : undefined}
                  aria-describedby={errors.topic ? 'ct-topic-error' : undefined}
                >
                  <option value="">Choose a topic…</option>
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
                {errors.topic && (
                  <p id="ct-topic-error" className="field-error">
                    {errors.topic}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ct-message">Your message</label>
                <textarea
                  id="ct-message"
                  className="input"
                  rows={5}
                  placeholder="Tell us what you would like to know…"
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'ct-message-error' : undefined}
                />
                {errors.message && (
                  <p id="ct-message-error" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-accent btn-lg">
                <Icon name="send" size={18} /> Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
