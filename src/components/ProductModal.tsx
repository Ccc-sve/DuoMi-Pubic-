import { useEffect, useRef, useState } from 'react';
import type { Product } from '../types';
import { COMPARISON_CATEGORIES, formatRM } from '../data/products';
import { MAX_QUANTITY, useCart } from '../context/CartContext';
import { useI18n } from '../i18n';
import { Icon } from './Icons';
import { Img } from './Img';
import { Rating } from './Rating';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

/** Accessible product details dialog opened by "View Details". */
export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart, openCart } = useCart();
  const { t, ta } = useI18n();
  const [quantity, setQuantity] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `product-modal-title-${product.id}`;

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleAdd = () => {
    addToCart(product.id, quantity);
    openCart();
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label={t('modal.close')}
        >
          <Icon name="close" size={20} />
        </button>

        <div className={`modal__media modal__media--${product.accent}`}>
          <Img src={product.image} alt={`${product.name} robot vacuum cleaner`} loading="eager" />
        </div>

        <div className="modal__body">
          <h2 id={titleId}>{product.name}</h2>
          <p className="p-card__tagline">{t(`product.${product.id}.tagline`)}</p>

          <div className="modal__price-row">
            <span className="price-value">{formatRM(product.price)}</span>
            <Rating value={product.rating} />
          </div>

          <p className="modal__desc">{t(`product.${product.id}.description`)}</p>

          <h3 className="modal__sub">{t('modal.keyFeatures')}</h3>
          <ul className="p-card__features">
            {ta(`product.${product.id}.features`).map((feature) => (
              <li key={feature}>
                <Icon name="check" size={16} className="p-card__check" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <h3 className="modal__sub">{t('modal.atAGlance')}</h3>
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
  );
}
