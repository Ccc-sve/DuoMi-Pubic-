import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './App';
import { CartProvider } from './context/CartContext';
import { I18nProvider } from './i18n';
import './styles/global.css';

// HashRouter keeps navigation working on static hosts like GitHub Pages,
// where the server does not rewrite unknown paths back to index.html.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <I18nProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </I18nProvider>
    </HashRouter>
  </StrictMode>
);
