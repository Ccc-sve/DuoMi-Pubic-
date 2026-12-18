import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Icon } from './Icons';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';

/** Single source of truth for the main navigation. */
export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Our Products' },
  { to: '/compare', label: 'Compare Models' },
  { to: '/technology', label: 'Smart Technology' },
  { to: '/reviews', label: 'Recommendations & Reviews' },
  { to: '/support', label: 'Support' },
  { to: '/about', label: 'About Us & Contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <p className="announce">
        A simulated store built for the LEM313 Assignment 2 project (Group 16) — browsing,
        cart and checkout are demonstrations; no real orders or payments.
      </p>
      <header className="nav">
        <div className="nav__inner container">
          <Link to="/" className="nav__brand" aria-label="DUOMI home" onClick={closeMenu}>
            <Logo compact />
          </Link>

          <nav className="nav__desktop" aria-label="Main navigation">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__cart"
              onClick={openCart}
              aria-label={`Open shopping cart, ${count} item${count === 1 ? '' : 's'}`}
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
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" className="nav__mobile" aria-label="Mobile navigation">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
