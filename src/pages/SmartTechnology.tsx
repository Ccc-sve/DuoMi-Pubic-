import { Link } from 'react-router-dom';
import { TECH_GLOSSARY_IDS, TECH_SECTIONS } from '../data/technology';
import { getProduct } from '../data/products';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';
import { useI18n } from '../i18n';

export function SmartTechnology() {
  const { t } = useI18n();

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">{t('tech.kicker')}</p>
          <h1>{t('tech.title')}</h1>
          <p className="page-head__lede">{t('tech.lede')}</p>
        </div>
      </header>

      <section className="section" aria-label={t('tech.title')}>
        <div className="container">
          <div className="tech-list">
            {TECH_SECTIONS.map((section, index) => (
              <article
                className={`tech-row${index % 2 === 1 ? ' tech-row--flip' : ''}`}
                key={section.id}
                id={section.id}
              >
                <div className="tech-row__media">
                  <Img src={section.image} alt={t(`tech.${section.id}.title`)} loading="lazy" />
                </div>
                <div className="tech-row__body">
                  <p className="kicker">{t(`tech.${section.id}.kicker`)}</p>
                  <h2>{t(`tech.${section.id}.title`)}</h2>
                  <p>{t(`tech.${section.id}.explain`)}</p>
                  <h3 className="tech-row__sub">{t('tech.why')}</h3>
                  <ul className="benefit-list">
                    {[1, 2, 3].map((n) => (
                      <li key={n}>
                        <Icon name="checkCircle" size={18} />
                        <span>{t(`tech.${section.id}.b${n}`)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="tech-row__models">
                    <span className="tech-row__models-label">{t('tech.available')}</span>
                    {section.modelIds.map((id) => {
                      const product = getProduct(id);
                      return (
                        <Link
                          key={id}
                          to="/products"
                          state={{ highlight: id }}
                          className={`chip chip--model chip--${product.accent}`}
                        >
                          {product.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label={t('tech.glossary.title')}>
        <div className="container">
          <h2 className="glossary-title">{t('tech.glossary.title')}</h2>
          <div className="grid-3">
            {TECH_GLOSSARY_IDS.map((id) => (
              <div className="why-card" key={id}>
                <span className="why-card__icon">
                  <Icon name="book" size={24} />
                </span>
                <h3>{t(`tech.glossary.${id}.term`)}</h3>
                <p>{t(`tech.glossary.${id}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>{t('tech.cta.title')}</h2>
          <p>{t('tech.cta.text')}</p>
          <div className="cta-band__actions">
            <Link to="/compare" className="btn btn-accent btn-lg">
              {t('tech.cta.button')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
