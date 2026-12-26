import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '../context/CartContext';
import { I18nProvider } from '../i18n';

/** Render a page/component with the providers the app uses. */
export function renderApp(ui: ReactElement, initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <I18nProvider>
        <CartProvider>{ui}</CartProvider>
      </I18nProvider>
    </MemoryRouter>
  );
}
