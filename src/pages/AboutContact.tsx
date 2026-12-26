import { useState } from 'react';
import type { FormEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';

const BANNER_IMAGE = './images/hero-cover.jpg';

const AUDIENCES = [
  { icon: 'home' as const, titleKey: 'about.audiences.busy', textKey: 'about.audiences.busyP' },
  { icon: 'lightbulb' as const, titleKey: 'about.audiences.curious', textKey: 'about.audiences.curiousP' },
];

const TOPIC_KEYS = ['choosing', 'order', 'parts', 'warranty', 'other'];

const MODEL_OPTIONS = [
  { value: '', key: 'form.modelChoose' },
  { value: 'Duomi LITE (DM-L1)', key: null },
  { value: 'Duomi PRO (DM-P1)', key: null },
  { value: 'Duomi ULTRA (DM-U1)', key: null },
  { value: 'Not sure yet', key: 'form.model.unsure' },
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
  const { t } = useI18n();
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
    if (form.name.trim().length < 2) next.name = t('form.error.name');
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = t('form.error.email');
    if (!form.topic) next.topic = t('form.error.topic');
    if (form.message.trim().length < 10) next.message = t('form.error.message');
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
          <p className="kicker kicker--light">{t('about.kicker')}</p>
          <h1>{t('about.title')}</h1>
          <p className="page-head__lede">{t('about.lede')}</p>
        </div>
      </header>

      {/* ------------------------------------------------ brand story */}
      <section className="section" aria-labelledby="about-title">
        <div className="container about__grid">
          <div>
            <SectionHeading
              id="about-title"
              kicker={t('about.about.kicker')}
              title={t('about.about.title')}
              lede={t('about.about.lede')}
            />
          </div>
          <div className="about__story card">
            <h3>{t('about.story.title')}</h3>
            <p>{t('about.story.p1')}</p>
            <p>{t('about.story.p2')}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ audiences */}
      <section className="section section-alt" aria-labelledby="audiences-title">
        <div className="container">
          <SectionHeading
            center
            id="audiences-title"
            kicker={t('about.audiences.kicker')}
            title={t('about.audiences.title')}
            lede={t('about.audiences.lede')}
          />
          <div className="grid-2">
            {AUDIENCES.map((audience) => (
              <div className="vm-card" key={audience.titleKey}>
                <span className="vm-card__icon">
                  <Icon name={audience.icon} size={26} />
                </span>
                <h3>{t(audience.titleKey)}</h3>
                <p>{t(audience.textKey)}</p>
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
              kicker={t('about.contact.kicker')}
              title={t('about.contact.title')}
              lede={t('about.contact.lede')}
            />
            <address className="contact__details">
              <p className="contact__line">
                <Icon name="map" size={18} />
                {t('about.address')}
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
              <h3>{t('form.success.title')}</h3>
              <p>{t('form.success.body', { name: form.name.trim() })}</p>
              <button type="button" className="btn btn-primary" onClick={resetForm}>
                {t('form.success.again')}
              </button>
            </div>
          ) : (
            <form className="contact-form card" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="ct-name">{t('form.name')}</label>
                <input
                  id="ct-name"
                  className="input"
                  type="text"
                  autoComplete="name"
                  placeholder={t('form.namePlaceholder')}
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
                <label htmlFor="ct-email">{t('form.email')}</label>
                <input
                  id="ct-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  placeholder={t('form.emailPlaceholder')}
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
                <label htmlFor="ct-model">{t('form.model')}</label>
                <select
                  id="ct-model"
                  className="input"
                  value={form.model}
                  onChange={(e) => update('model', e.target.value)}
                >
                  {MODEL_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.key ? t(option.key) : option.value}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="ct-topic">{t('form.topic')}</label>
                <select
                  id="ct-topic"
                  className="input"
                  value={form.topic}
                  onChange={(e) => update('topic', e.target.value)}
                  aria-invalid={errors.topic ? true : undefined}
                  aria-describedby={errors.topic ? 'ct-topic-error' : undefined}
                >
                  <option value="">{t('form.topicChoose')}</option>
                  {TOPIC_KEYS.map((topic) => (
                    <option key={topic} value={t(`form.topic.${topic}`)}>
                      {t(`form.topic.${topic}`)}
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
                <label htmlFor="ct-message">{t('form.message')}</label>
                <textarea
                  id="ct-message"
                  className="input"
                  rows={5}
                  placeholder={t('form.messagePlaceholder')}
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
                <Icon name="send" size={18} /> {t('form.send')}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
