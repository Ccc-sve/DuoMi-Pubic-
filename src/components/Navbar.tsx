import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icons';
import { Logo } from './Logo';
import { LanguageSwitcher, useI18n } from '../i18n';
import { useCart } from '../context/CartContext';

/** Single source of truth for the main navigation. */
export const NAV_LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/products', key: 'nav.products' },
  { to: '/compare', key: 'nav.compare' },
  { to: '/technology', key: 'nav.technology' },
  { to: '/reviews', key: 'nav.reviews' },
  { to: '/support', key: 'nav.support' },
  { to: '/about', key: 'nav.about' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();
  const { t } = useI18n();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" aria-label={t('brand.home')} onClick={closeMenu}>
          <Logo />
        </Link>

        <nav className="nav__desktop" aria-label={t('nav.main')}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
                >
                  {t(link.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <LanguageSwitcher className="lang-switcher--desktop" />
          <button
            type="button"
            className="nav__cart"
            onClick={openCart}
            aria-label={count === 1 ? t('nav.cartOne') : t('nav.cart', { count })}
          >
            <Icon name="cart" />
            {count > 0 && (
              <span className="nav__cart-count" key={count} aria-hidden="true">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t('nav.menuClose') : t('nav.menuOpen')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="nav__mobile" aria-label={t('nav.mobile')}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
                  onClick={closeMenu}
                >
                  {t(link.key)}
                </NavLink>
              </li>
            ))}
            <li className="nav__mobile-lang">
              <LanguageSwitcher />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
