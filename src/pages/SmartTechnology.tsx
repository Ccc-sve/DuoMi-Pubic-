import { Link } from 'react-router-dom';
import { TECH_SECTIONS } from '../data/technology';
import { getProduct } from '../data/products';
import { Img } from '../components/Img';
import { Icon } from '../components/Icons';

export function SmartTechnology() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">Smart Technology</p>
          <h1>The tech inside DUOMI, minus the jargon</h1>
          <p className="page-head__lede">
            You do not need an engineering degree to shop for a robot vacuum. Here is what each
            technology actually does, why it makes your life easier, and which models include it.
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

      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2>See which technologies fit your budget</h2>
          <p>Every feature above maps to a model in our comparison table — highlighted for your needs.</p>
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
