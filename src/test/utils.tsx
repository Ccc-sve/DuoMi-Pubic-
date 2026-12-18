import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '../context/CartContext';

/** Render a page/component with the providers the app uses. */
export function renderApp(ui: ReactElement, initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <CartProvider>{ui}</CartProvider>
    </MemoryRouter>
  );
}
