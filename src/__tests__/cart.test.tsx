import { describe, expect, it } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { CartProvider, useCart } from '../context/CartContext';
import { I18nProvider } from '../i18n';

function Harness() {
  const cart = useCart();
  return (
    <div>
      <button type="button" onClick={() => cart.addToCart('lite')}>
        add-lite
      </button>
      <button type="button" onClick={() => cart.addToCart('pro', 2)}>
        add-pro-x2
      </button>
      <button type="button" onClick={() => cart.setQuantity('lite', 3)}>
        set-lite-3
      </button>
      <button type="button" onClick={() => cart.setQuantity('lite', 0)}>
        zero-lite
      </button>
      <button type="button" onClick={() => cart.removeFromCart('pro')}>
        remove-pro
      </button>
      <button type="button" onClick={() => cart.clearCart()}>
        clear
      </button>
      <span data-testid="count">{cart.count}</span>
      <span data-testid="subtotal">{cart.subtotalLabel}</span>
      <span data-testid="items">{JSON.stringify(cart.items)}</span>
    </div>
  );
}

function renderHarness() {
  return render(
    <I18nProvider>
      <CartProvider>
        <Harness />
      </CartProvider>
    </I18nProvider>
  );
}

describe('shopping cart state', () => {
  it('adds products and computes the total in Ringgit', () => {
    renderHarness();
    fireEvent.click(screen.getByText('add-lite'));
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM499');
  });

  it('stacks quantities for repeated adds', () => {
    renderHarness();
    const add = screen.getByText('add-lite');
    fireEvent.click(add);
    fireEvent.click(add);
    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM998');
  });

  it('caps quantity at the maximum of 10', () => {
    renderHarness();
    const add = screen.getByText('add-lite');
    for (let i = 0; i < 12; i += 1) fireEvent.click(add);
    expect(screen.getByTestId('count')).toHaveTextContent('10');
  });

  it('adjusts quantity up and down and removes at zero', () => {
    renderHarness();
    fireEvent.click(screen.getByText('add-lite'));
    fireEvent.click(screen.getByText('set-lite-3'));
    expect(screen.getByTestId('count')).toHaveTextContent('3');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM1,497');

    fireEvent.click(screen.getByText('zero-lite'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(screen.getByTestId('items')).toHaveTextContent('[]');
  });

  it('supports adding with an explicit quantity', () => {
    renderHarness();
    fireEvent.click(screen.getByText('add-pro-x2'));
    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM1,998');
  });

  it('removes a line item and clears the cart', () => {
    renderHarness();
    fireEvent.click(screen.getByText('add-lite'));
    fireEvent.click(screen.getByText('add-pro-x2'));
    fireEvent.click(screen.getByText('remove-pro'));
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM499');

    fireEvent.click(screen.getByText('clear'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });
});

describe('shopping cart persistence (LocalStorage)', () => {
  it('persists items across provider remounts (page refresh simulation)', () => {
    const first = render(
      <I18nProvider>
        <CartProvider>
          <Harness />
        </CartProvider>
      </I18nProvider>
    );
    fireEvent.click(screen.getByText('add-lite'));
    fireEvent.click(screen.getByText('add-pro-x2'));
    expect(screen.getByTestId('count')).toHaveTextContent('3');
    expect(window.localStorage.getItem('duomi-cart-v1')).toContain('lite');

    first.unmount();

    render(
      <I18nProvider>
        <CartProvider>
          <Harness />
        </CartProvider>
      </I18nProvider>
    );
    // A fresh provider re-reads LocalStorage, so the cart survives a refresh.
    expect(screen.getByTestId('count')).toHaveTextContent('3');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM2,497');
  });

  it('syncs with changes made in another tab (storage event)', () => {
    renderHarness();
    // Another tab adds an item: this tab must adopt it.
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'duomi-cart-v1',
          newValue: JSON.stringify({ items: [{ productId: 'ultra', quantity: 2 }] }),
        })
      );
    });
    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('subtotal')).toHaveTextContent('RM3,998');

    // Another tab clears the cart: this tab must empty too.
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: 'duomi-cart-v1', newValue: null })
      );
    });
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });

  it('ignores malformed data pushed by another tab', () => {
    renderHarness();
    fireEvent.click(screen.getByText('add-lite'));
    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', { key: 'duomi-cart-v1', newValue: '{broken json' })
      );
    });
    // The in-memory cart survives an unparseable update.
    expect(screen.getByTestId('count')).toHaveTextContent('1');
  });

  it('ignores corrupted saved data instead of crashing', () => {
    window.localStorage.setItem('duomi-cart-v1', '{not valid json');
    renderHarness();
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });

  it('drops entries for unknown products from saved data', () => {
    window.localStorage.setItem(
      'duomi-cart-v1',
      JSON.stringify({ items: [{ productId: 'mystery-model', quantity: 2 }] })
    );
    renderHarness();
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });
});
