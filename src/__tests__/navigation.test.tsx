import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';
import { renderApp } from '../test/utils';

describe('navigation — every main link opens its page', () => {
  it('shows the home page by default', () => {
    renderApp(<App />, '/');
    expect(
      screen.getByRole('heading', { level: 1, name: /A smarter home starts with Duomi/i })
    ).toBeInTheDocument();
  });

  it('opens each of the seven pages from the navbar', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/');

    const nav = screen.getByRole('navigation', { name: 'Main navigation' });

    const cases: { link: string; heading: RegExp }[] = [
      { link: 'Our products', heading: /Three robot vacuums, from RM499/i },
      { link: 'Compare models', heading: /Answer five questions, or go straight to the table/i },
      { link: 'Smart technology', heading: /See what each feature does, and what it does for you/i },
      { link: 'Recommendations and reviews', heading: /Find a home like yours, and see which model fits it/i },
      { link: 'Support', heading: /We are here to help/i },
      { link: 'About us and contact', heading: /Who we are, and how to reach us/i },
    ];

    for (const { link, heading } of cases) {
      await user.click(within(nav).getByRole('link', { name: link }));
      expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    }

    // Back home again.
    await user.click(within(nav).getByRole('link', { name: 'Home' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /A smarter home starts with Duomi/i })
    ).toBeInTheDocument();
  });

  it('switches the whole site between English, Chinese and Malay', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/');

    expect(
      screen.getByRole('heading', { level: 1, name: /A smarter home starts with Duomi/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(
      screen.getByRole('heading', { level: 1, name: '更聪明的家，从 Duomi 开始。' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: '产品' }).length).toBeGreaterThan(0);

    await user.click(screen.getByRole('button', { name: 'BM' }));
    expect(
      screen.getByRole('heading', { level: 1, name: 'Rumah yang lebih pintar bermula dengan Duomi.' })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /A smarter home starts with Duomi/i })
    ).toBeInTheDocument();
  });

  it('shows a friendly 404 page for unknown routes', () => {
    renderApp(<App />, '/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: /404/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toBeInTheDocument();
  });
});

describe('shopping flow — add to cart, adjust quantity, checkout', () => {
  it('adds a product from a card and shows it in the cart drawer', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
    await user.click(addButtons[0]); // Duomi LITE

    // Navbar badge updates.
    const cartButton = screen.getByRole('button', { name: /Open shopping cart, 1 item/i });
    expect(cartButton).toBeInTheDocument();

    await user.click(cartButton);
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(within(drawer).getByText('Duomi LITE')).toBeInTheDocument();
    expect(within(drawer).getByText('RM499', { selector: '.cart__item-price' })).toBeInTheDocument();
  });

  it('adjusts quantity, removes items and keeps the subtotal correct', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[0]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });

    await user.click(within(drawer).getByRole('button', { name: /Increase quantity of Duomi LITE/ }));
    expect(within(drawer).getByText('RM998', { selector: '.cart__item-total' })).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /Increase quantity of Duomi LITE/ }));
    expect(within(drawer).getByText('RM1,497', { selector: '.cart__item-total' })).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /Decrease quantity of Duomi LITE/ }));
    expect(within(drawer).getByText('RM998', { selector: '.cart__item-total' })).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /Remove Duomi LITE from cart/ }));
    expect(within(drawer).getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('completes a checkout and confirms the order', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[0]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    let drawer = screen.getByRole('dialog', { name: 'Shopping cart' });

    await user.click(within(drawer).getByRole('button', { name: /Checkout/ }));

    // Checkout form.
    await user.type(within(drawer).getByLabelText('Full name'), 'Aisyah Tan');
    await user.type(within(drawer).getByLabelText('Delivery address'), '12 Jalan Contoh, Kuala Lumpur');
    await user.click(within(drawer).getByRole('button', { name: /Place order/ }));

    drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(within(drawer).getByText('Order confirmed')).toBeInTheDocument();
    expect(within(drawer).getByText(/DM-/)).toBeInTheDocument();
    expect(within(drawer).getByText(/is confirmed/i)).toBeInTheDocument();

    // The cart is cleared after ordering.
    await user.click(within(drawer).getByRole('button', { name: 'Continue browsing' }));
    expect(screen.getByRole('button', { name: /Open shopping cart, 0 items/i })).toBeInTheDocument();
  });

  it('clears the whole cart with the Clear cart button', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    // Add two different models (query once — the first button's label
    // changes to "Added" after clicking, which would shift later queries).
    const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
    await user.click(addButtons[0]);
    await user.click(addButtons[1]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(within(drawer).getByText('Duomi LITE')).toBeInTheDocument();
    expect(within(drawer).getByText('Duomi PRO')).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: 'Clear cart' }));
    expect(within(drawer).getByText('Your cart is empty.')).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: 'Close cart' }));
    expect(screen.getByRole('button', { name: /Open shopping cart, 0 items/i })).toBeInTheDocument();
  });

  it('validates the checkout form before placing an order', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[0]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });

    await user.click(within(drawer).getByRole('button', { name: /Checkout/ }));
    await user.click(within(drawer).getByRole('button', { name: /Place order/ }));

    expect(within(drawer).getByText(/Please enter your full name/)).toBeInTheDocument();
    expect(within(drawer).getByText(/Please enter a delivery address/)).toBeInTheDocument();
  });
});
