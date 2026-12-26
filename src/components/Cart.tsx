import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { MAX_QUANTITY, useCart } from '../context/CartContext';
import { PRODUCT_BY_ID, formatRM } from '../data/products';
import { Icon } from './Icons';
import { Img } from './Img';

type Phase = 'cart' | 'checkout' | 'success';

interface CheckoutForm {
  name: string;
  address: string;
  note: string;
}

const EMPTY_FORM: CheckoutForm = { name: '', address: '', note: '' };

/**
 * Shopping-cart drawer with checkout. The cart is persisted in LocalStorage;
 * orders are confirmed on screen with an order reference.
 */
export function Cart() {
  const {
    isOpen,
    closeCart,
    items,
    count,
    subtotalLabel,
    removeFromCart,
    setQuantity,
    clearCart,
  } = useCart();

  const [phase, setPhase] = useState<Phase>('cart');
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<{ name?: string; address?: string }>({});
  const [orderRef, setOrderRef] = useState('');
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (phase === 'cart' && items.length === 0 && orderRef) setOrderRef('');
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, closeCart, phase, items.length, orderRef]);

  if (!isOpen) return null;

  const beginCheckout = () => {
    if (items.length === 0) return;
    setErrors({});
    setPhase('checkout');
  };

  const placeOrder = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name (at least 2 characters).';
    if (form.address.trim().length < 5) nextErrors.address = 'Please enter a delivery address (at least 5 characters).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setOrderRef(`DM-${Date.now().toString(36).toUpperCase()}`);
    clearCart();
    setPhase('success');
    setForm(EMPTY_FORM);
  };

  return (
    <>
      <div className="cart-overlay" onClick={closeCart} aria-hidden="true" />
      <aside className="cart" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <header className="cart__head">
          <h2>
            {phase === 'cart' && (
              <>
                Your cart <span className="cart__count">({count})</span>
              </>
            )}
            {phase === 'checkout' && 'Checkout'}
            {phase === 'success' && 'Order confirmed'}
          </h2>
          <button ref={closeRef} type="button" className="cart__close" onClick={closeCart} aria-label="Close cart">
            <Icon name="close" size={20} />
          </button>
        </header>

        {phase === 'cart' && (
          <>
            {items.length === 0 ? (
              <div className="cart__empty">
                <Icon name="cart" size={44} />
                <p>Your cart is empty.</p>
                <p className="cart__empty-sub">
                  Head to Our products and pick the Duomi that fits your home.
                </p>
              </div>
            ) : (
              <>
                <ul className="cart__list">
                  {items.map((item) => {
                    const product = PRODUCT_BY_ID[item.productId];
                    return (
                      <li key={item.productId} className="cart__item">
                        <div className={`cart__thumb cart__thumb--${product.accent}`}>
                          <Img
                            src={product.image}
                            alt={`${product.name} robot vacuum cleaner`}
                            loading="lazy"
                          />
                        </div>
                        <div className="cart__item-info">
                          <p className="cart__item-name">{product.name}</p>
                          <p className="cart__item-price">{formatRM(product.price)}</p>
                          <div className="qty">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              disabled={item.quantity <= 1}
                              onClick={() => setQuantity(item.productId, item.quantity - 1)}
                            >
                              <Icon name="minus" size={14} />
                            </button>
                            <span className="qty__value" aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              disabled={item.quantity >= MAX_QUANTITY}
                              onClick={() => setQuantity(item.productId, item.quantity + 1)}
                            >
                              <Icon name="plus" size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="cart__item-right">
                          <p className="cart__item-total">
                            {formatRM(product.price * item.quantity)}
                          </p>
                          <button
                            type="button"
                            className="cart__remove"
                            onClick={() => removeFromCart(item.productId)}
                            aria-label={`Remove ${product.name} from cart`}
                          >
                            <Icon name="trash" size={16} />
                            <span>Remove</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <footer className="cart__foot">
                  <p className="cart__subtotal">
                    <span>Subtotal</span>
                    <strong>{subtotalLabel}</strong>
                  </p>
                  <p className="cart__delivery">
                    Delivery RM12 — free when you spend RM200 or more.
                  </p>
                  <button type="button" className="btn btn-accent btn-block" onClick={beginCheckout}>
                    Checkout
                  </button>
                  <button type="button" className="cart__clear-all" onClick={clearCart}>
                    <Icon name="trash" size={14} />
                    Clear cart
                  </button>
                </footer>
              </>
            )}
          </>
        )}

        {phase === 'checkout' && (
          <form className="checkout" onSubmit={placeOrder} noValidate>
            <p className="checkout__intro">
              Where should we deliver your Duomi? Delivery costs RM12, and it is free when you
              spend RM200 or more.
            </p>

            <div className="checkout__summary">
              {items.map((item) => {
                const product = PRODUCT_BY_ID[item.productId];
                return (
                  <p key={item.productId}>
                    <span>
                      {product.name} × {item.quantity}
                    </span>
                    <strong>{formatRM(product.price * item.quantity)}</strong>
                  </p>
                );
              })}
              <p className="checkout__total">
                <span>Total</span>
                <strong>{subtotalLabel}</strong>
              </p>
            </div>

            <div className="field">
              <label htmlFor="co-name">Full name</label>
              <input
                id="co-name"
                className="input"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'co-name-error' : undefined}
              />
              {errors.name && (
                <p id="co-name-error" className="field-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="co-address">Delivery address</label>
              <textarea
                id="co-address"
                className="input"
                rows={3}
                autoComplete="street-address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                aria-invalid={errors.address ? true : undefined}
                aria-describedby={errors.address ? 'co-address-error' : undefined}
              />
              {errors.address && (
                <p id="co-address-error" className="field-error">
                  {errors.address}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="co-note">Delivery note (optional)</label>
              <input
                id="co-note"
                className="input"
                type="text"
                placeholder="e.g. leave with security if nobody is home"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-accent btn-block">
              Place order
            </button>
            <button type="button" className="btn btn-ghost btn-block" onClick={() => setPhase('cart')}>
              Back to cart
            </button>
          </form>
        )}

        {phase === 'success' && (
          <div className="order-success">
            <span className="order-success__icon">
              <Icon name="checkCircle" size={40} />
            </span>
            <h3>Thank you, {form.name.trim() || 'friend'}!</h3>
            <p>
              Your order <strong>{orderRef}</strong> is confirmed. We have sent the receipt to
              your email and will let you know as soon as your Duomi ships.
            </p>
            <button type="button" className="btn btn-primary btn-block" onClick={closeCart}>
              Continue browsing
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
