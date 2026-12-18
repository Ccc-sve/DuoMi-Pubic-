import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';
import { renderApp } from '../test/utils';

describe('navigation — every main link opens its page', () => {
  it('shows the home page by default', () => {
    renderApp(<App />, '/');
    expect(
      screen.getByRole('heading', { level: 1, name: /A Smarter Home Starts with DUOMI/i })
    ).toBeInTheDocument();
  });

  it('opens each of the seven pages from the navbar', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/');

    const nav = screen.getByRole('navigation', { name: 'Main navigation' });

    const cases: { link: string; heading: RegExp }[] = [
      { link: 'Our Products', heading: /Three DUOMIs, zero confusion/i },
      { link: 'Compare Models', heading: /Find your DUOMI in five questions/i },
      { link: 'Smart Technology', heading: /The tech inside DUOMI, minus the jargon/i },
      { link: 'Recommendations & Reviews', heading: /What to buy, and what people say/i },
      { link: 'Support', heading: /Help for every step of ownership/i },
      { link: 'About Us & Contact', heading: /The story behind DUOMI/i },
    ];

    for (const { link, heading } of cases) {
      await user.click(within(nav).getByRole('link', { name: link }));
      expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    }

    // Back home again.
    await user.click(within(nav).getByRole('link', { name: 'Home' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /A Smarter Home Starts with DUOMI/i })
    ).toBeInTheDocument();
  });

  it('shows a friendly 404 page for unknown routes', () => {
    renderApp(<App />, '/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: /404/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toBeInTheDocument();
  });
});

describe('shopping flow — add to cart, adjust quantity, simulated checkout', () => {
  it('adds a product from a card and shows it in the cart drawer', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
    await user.click(addButtons[0]); // DUOMI LITE

    // Navbar badge updates.
    const cartButton = screen.getByRole('button', { name: /Open shopping cart, 1 item/i });
    expect(cartButton).toBeInTheDocument();

    await user.click(cartButton);
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(within(drawer).getByText('DUOMI LITE')).toBeInTheDocument();
    expect(within(drawer).getByText('RM499', { selector: '.cart__item-price' })).toBeInTheDocument();
  });

  it('adjusts quantity, removes items and keeps the subtotal correct', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[0]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });

    await user.click(within(drawer).getByRole('button', { name: /Increase quantity of DUOMI LITE/ }));
    expect(within(drawer).getByText('RM998', { selector: '.cart__item-total' })).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /Increase quantity of DUOMI LITE/ }));
    expect(within(drawer).getByText('RM1,497', { selector: '.cart__item-total' })).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /Decrease quantity of DUOMI LITE/ }));
    expect(within(drawer).getByText('RM998', { selector: '.cart__item-total' })).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /Remove DUOMI LITE from cart/ }));
    expect(within(drawer).getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('completes a simulated checkout without collecting payment', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[0]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    let drawer = screen.getByRole('dialog', { name: 'Shopping cart' });

    await user.click(within(drawer).getByRole('button', { name: /Checkout \(simulated\)/ }));

    // Demo checkout form.
    await user.type(within(drawer).getByLabelText('Full name'), 'Aisyah Tan');
    await user.type(within(drawer).getByLabelText('Delivery address'), '12 Jalan Example, Kuala Lumpur');
    await user.click(
      within(drawer).getByRole('checkbox', {
        name: /I understand this is a simulated checkout/,
      })
    );
    await user.click(within(drawer).getByRole('button', { name: /Place demo order/ }));

    drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(within(drawer).getByText('Order placed (demo)')).toBeInTheDocument();
    expect(within(drawer).getByText(/DUOMI-/)).toBeInTheDocument();
    expect(within(drawer).getByText(/No payment was collected/)).toBeInTheDocument();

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
    expect(within(drawer).getByText('DUOMI LITE')).toBeInTheDocument();
    expect(within(drawer).getByText('DUOMI PRO')).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: 'Remove all items from cart' }));
    expect(within(drawer).getByText('Your cart is empty.')).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: 'Close cart' }));
    expect(screen.getByRole('button', { name: /Open shopping cart, 0 items/i })).toBeInTheDocument();
  });

  it('validates the demo checkout form before placing an order', async () => {
    const user = userEvent.setup();
    renderApp(<App />, '/products');

    await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[0]);
    await user.click(screen.getByRole('button', { name: /Open shopping cart/i }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });

    await user.click(within(drawer).getByRole('button', { name: /Checkout \(simulated\)/ }));
    await user.click(within(drawer).getByRole('button', { name: /Place demo order/ }));

    expect(within(drawer).getByText(/Please enter your full name/)).toBeInTheDocument();
    expect(within(drawer).getByText(/Please enter a delivery address/)).toBeInTheDocument();
    expect(within(drawer).getByText(/Please tick the box/)).toBeInTheDocument();
  });
});
