import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { ScrollToTop, useScrollToSection } from './components/ScrollToTop';
import { useCart } from './context/CartContext';
import { useI18n } from './i18n';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { CompareModels } from './pages/CompareModels';
import { SmartTechnology } from './pages/SmartTechnology';
import { Reviews } from './pages/Reviews';
import { Support } from './pages/Support';
import { AboutContact } from './pages/AboutContact';
import { NotFound } from './pages/NotFound';

export function App() {
  useScrollToSection();
  const { announcement } = useCart();
  const { t } = useI18n();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('skipLink')}
      </a>

      <ScrollToTop />
      <Navbar />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/compare" element={<CompareModels />} />
          <Route path="/technology" element={<SmartTechnology />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/support" element={<Support />} />
          <Route path="/about" element={<AboutContact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <Cart />

      {/* Screen-reader announcements for cart actions */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement ? announcement.text : ''}
      </p>
    </>
  );
}
