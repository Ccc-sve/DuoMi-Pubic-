import { Link } from 'react-router-dom';
import { TECH_GLOSSARY, TECH_SECTIONS } from '../data/technology';
import { getProduct } from '../data/products';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';

export function SmartTechnology() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">Smart technology</p>
          <h1>See what each feature does, and what it does for you</h1>
          <p className="page-head__lede">
            Every technology explained in plain words — what it is, why it helps, and which
            models have it.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Technology sections">
        <div className="container">
          <div className="tech-list">
            {TECH_SECTIONS.map((section, index) => (
              <article
                className={`tech-row${index % 2 === 1 ? ' tech-row--flip' : ''}`}
                key={section.id}
                id={section.id}
              >
                <div className="tech-row__media">
                  <Img src={section.image} alt={section.alt} loading="lazy" />
                </div>
                <div className="tech-row__body">
                  <p className="kicker">{section.kicker}</p>
                  <h2>{section.title}</h2>
                  <p>{section.explain}</p>
                  <h3 className="tech-row__sub">Why it matters to you</h3>
                  <ul className="benefit-list">
                    {section.benefits.map((benefit) => (
                      <li key={benefit}>
                        <Icon name="checkCircle" size={18} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="tech-row__models">
                    <span className="tech-row__models-label">Available on</span>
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

      <section className="section section-alt" aria-label="Technical words, made simple">
        <div className="container">
          <h2 className="glossary-title">Technical words, made simple</h2>
          <div className="grid-3">
            {TECH_GLOSSARY.map((entry) => (
              <div className="why-card" key={entry.term}>
                <span className="why-card__icon">
                  <Icon name="book" size={24} />
                </span>
                <h3>{entry.term}</h3>
                <p>{entry.definition}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>Know what you need?</h2>
          <p>See every model side by side, or let five questions point you to the right one.</p>
          <div className="cta-band__actions">
            <Link to="/compare" className="btn btn-accent btn-lg">
              Compare the models
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
