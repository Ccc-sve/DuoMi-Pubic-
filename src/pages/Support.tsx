import { Link } from 'react-router-dom';
import { FAQ_IDS } from '../data/faqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { SectionHeading } from '../components/SectionHeading';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';
import { sectionLink } from '../components/ScrollToTop';
import { useI18n } from '../i18n';

const BANNER_IMAGE = './images/support-underside.png';

const STEP_IMAGES = [
  './images/support-step-1.png',
  './images/support-step-2.png',
  './images/support-step-3.png',
  './images/support-step-4.png',
  './images/support-step-5.png',
  './images/support-step-6.png',
];

export function Support() {
  const { t } = useI18n();

  return (
    <>
      <header
        className="page-head page-head--image"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 21, 38, 0.78), rgba(7, 21, 38, 0.78)), url(${BANNER_IMAGE})`,
        }}
      >
        <div className="container">
          <p className="kicker kicker--light">{t('support.kicker')}</p>
          <h1>{t('support.title')}</h1>
          <p className="page-head__lede">{t('support.lede')}</p>
        </div>
      </header>

      {/* ------------------------------------------------ user guide */}
      <section className="section" aria-labelledby="user-guide">
        <div className="container">
          <SectionHeading
            center
            id="user-guide"
            kicker={t('support.steps.kicker')}
            title={t('support.steps.title')}
            lede={t('support.steps.lede')}
          />
          <div className="guide-grid">
            {STEP_IMAGES.map((image, index) => {
              const n = index + 1;
              return (
                <article className="guide-card" key={image}>
                  <span className="guide-card__icon" aria-hidden="true">
                    {n}
                  </span>
                  <div className="guide-card__media">
                    <Img src={image} alt={t(`support.steps.${n}t`)} loading="lazy" />
                  </div>
                  <h3>{t(`support.steps.${n}t`)}</h3>
                  <p className="guide-card__intro">{t(`support.steps.${n}p`)}</p>
                </article>
              );
            })}
          </div>

          <div className="photo-strip" role="group" aria-label={t('support.photos.label')}>
            <figure className="photo-strip__item">
              <img src="./images/photo-dock.jpg" alt={t('support.photos.dock')} loading="lazy" />
              <figcaption>
                {t('support.photos.dock')}{' '}
                <a href="https://www.flickr.com/people/16105436@N00" target="_blank" rel="noreferrer">
                  Kai Hendry
                </a>{' '}
                ·{' '}
                <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
                  CC BY 2.0
                </a>{' '}
                {t('support.photos.via')}
              </figcaption>
            </figure>
            <figure className="photo-strip__item">
              <img src="./images/photo-underside.jpg" alt={t('support.photos.underside')} loading="lazy" />
              <figcaption>
                {t('support.photos.underside')}{' '}
                <a href="https://commons.wikimedia.org/wiki/User:Piperpet" target="_blank" rel="noreferrer">
                  Piperpet
                </a>{' '}
                ·{' '}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
                  CC BY-SA 4.0
                </a>{' '}
                {t('support.photos.via')}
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
            kicker={t('support.faq.kicker')}
            title={t('support.faq.title')}
            lede={t('support.faq.lede')}
          />
          <FAQAccordion items={FAQ_IDS} defaultOpenId="what-is-duomi" />
        </div>
      </section>

      {/* ------------------------------------------------ warranty */}
      <section className="section" aria-labelledby="warranty">
        <div className="container">
          <SectionHeading
            center
            id="warranty"
            kicker={t('support.warranty.kicker')}
            title={t('support.warranty.title')}
            lede={t('support.warranty.lede')}
          />
          <div className="grid-3">
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="shield" size={22} />
              </span>
              <h3>{t('support.warranty.robot')}</h3>
              <p>{t('support.warranty.robotP')}</p>
            </div>
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="zap" size={22} />
              </span>
              <h3>{t('support.warranty.battery')}</h3>
              <p>{t('support.warranty.batteryP')}</p>
            </div>
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="refresh" size={22} />
              </span>
              <h3>{t('support.warranty.parts')}</h3>
              <p>{t('support.warranty.partsP')}</p>
            </div>
          </div>
          <div className="grid-2 warranty-extra">
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="message" size={22} />
              </span>
              <h3>{t('support.warranty.claim')}</h3>
              <p>{t('support.warranty.claimP')}</p>
            </div>
            <div className="warranty-card">
              <span className="warranty-card__icon">
                <Icon name="checkCircle" size={22} />
              </span>
              <h3>{t('support.warranty.rights')}</h3>
              <p>{t('support.warranty.rightsP')}</p>
            </div>
          </div>
          <p className="support-cta">
            <Icon name="message" size={18} />
            {t('support.stuck')}
            <Link {...sectionLink('/about', 'contact')} className="btn btn-outline btn-sm">
              {t('support.stuck.cta')}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
