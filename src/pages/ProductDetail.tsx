import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { COMPARISON_CATEGORIES, formatRM, getProduct } from '../data/products';
import { MAX_QUANTITY, useCart } from '../context/CartContext';
import { useI18n } from '../i18n';
import type { ProductId } from '../types';
import { Icon } from '../components/Icons';
import { Img } from '../components/Img';
import { Rating } from '../components/Rating';

/**
 * Standalone product detail page (opened by "View Details"). A full page
 * instead of a modal — no overlay, no open/close animation, no flicker.
 */
export function ProductDetail() {
  const { id } = useParams();
  const { t, ta } = useI18n();
  const { addToCart, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = id ? getProduct(id as ProductId) : undefined;
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const handleAdd = () => {
    addToCart(product.id, quantity);
    openCart();
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">{t('products.kicker')}</p>
          <h1>{product.name}</h1>
        </div>
      </header>

      <section className="section" aria-label={product.name}>
        <div className="container">
          <p className="pdetail__back">
            <Link to="/products" className="btn btn-outline btn-sm">
              <Icon name="arrowLeft" size={16} /> {t('detail.backToProducts')}
            </Link>
          </p>

          <div className="pdetail__grid">
            <div className="pdetail__media">
              <Img src={product.image} alt={`${product.name} robot vacuum cleaner`} loading="eager" />
            </div>

            <div className="pdetail__body">
              <p className="p-card__tagline">{t(`product.${product.id}.tagline`)}</p>

              <div className="modal__price-row">
                <span className="price-value">{formatRM(product.price)}</span>
                <Rating value={product.rating} />
              </div>

              <p className="modal__desc">{t(`product.${product.id}.description`)}</p>

              <h2 className="modal__sub">{t('modal.keyFeatures')}</h2>
              <ul className="p-card__features">
                {ta(`product.${product.id}.features`).map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={16} className="p-card__check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <h2 className="modal__sub">{t('modal.atAGlance')}</h2>
              <dl className="modal__specs">
                <div>
                  <dt>{t('modal.price')}</dt>
                  <dd>{formatRM(product.price)}</dd>
                </div>
                {COMPARISON_CATEGORIES.map(({ key, label }) => (
                  <div key={key}>
                    <dt>{t(label)}</dt>
                    <dd>{product.specs[key]}</dd>
                  </div>
                ))}
              </dl>

              <div className="modal__buy">
                <div className="qty">
                  <button
                    type="button"
                    aria-label={t('modal.qtyDecrease', { name: product.name })}
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <Icon name="minus" size={16} />
                  </button>
                  <span className="qty__value" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={t('modal.qtyIncrease', { name: product.name })}
                    disabled={quantity >= MAX_QUANTITY}
                    onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                  >
                    <Icon name="plus" size={16} />
                  </button>
                </div>
                <button type="button" className="btn btn-accent" onClick={handleAdd}>
                  <Icon name="cart" size={18} />
                  {t('card.addToCart')}
                </button>
              </div>

              <p className="modal__note">{t('modal.delivery')}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
