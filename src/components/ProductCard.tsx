import { useEffect, useRef, useState } from 'react';
import type { Product } from '../types';
import { formatRM } from '../data/products';
import { useCart } from '../context/CartContext';
import { useI18n } from '../i18n';
import { Icon } from './Icons';
import { Img } from './Img';
import { Rating } from './Rating';
import { ProductModal } from './ProductModal';

interface ProductCardProps {
  product: Product;
  /** Optional ribbon text, e.g. "Best for Budget". */
  badge?: string;
  /** Briefly highlights the card (used when arriving from a "view this model" link). */
  highlighted?: boolean;
}

export function ProductCard({ product, badge, highlighted = false }: ProductCardProps) {
  const { addToCart } = useCart();
  const { t, ta } = useI18n();
  const [modalOpen, setModalOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleAdd = () => {
    addToCart(product.id);
    setAdded(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article
      className={`p-card${highlighted ? ' p-card--flash' : ''}`}
      id={`product-${product.id}`}
    >
      {badge && <span className="p-card__ribbon">{badge}</span>}

      <div className={`p-card__media p-card__media--${product.accent}`}>
        <Img src={product.image} alt={`${product.name} robot vacuum cleaner`} loading="lazy" />
      </div>

      <div className="p-card__body">
        <h3 className="p-card__name">{product.name}</h3>
        <p className="p-card__tagline">{t(`product.${product.id}.tagline`)}</p>

        <div className="p-card__rating">
          <Rating value={product.rating} />
        </div>

        <p className="p-card__price">
          <span className="price-value">{formatRM(product.price)}</span>
        </p>

        <ul className="p-card__features">
          {ta(`product.${product.id}.features`).slice(0, 3).map((feature) => (
            <li key={feature}>
              <Icon name="check" size={16} className="p-card__check" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="p-card__actions">
          <button type="button" className="btn btn-outline" onClick={() => setModalOpen(true)}>
            {t('card.viewDetails')}
          </button>
          <button
            type="button"
            className={`btn btn-accent${added ? ' btn--added' : ''}`}
            onClick={handleAdd}
          >
            <Icon name={added ? 'checkCircle' : 'cart'} size={17} />
            {added ? t('card.added') : t('card.addToCart')}
          </button>
        </div>
      </div>

      {modalOpen && <ProductModal product={product} onClose={() => setModalOpen(false)} />}
    </article>
  );
}
