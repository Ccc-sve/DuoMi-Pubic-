import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { sectionLink } from './ScrollToTop';
import { NAV_LINKS } from './Navbar';

const SHOP_LINKS = ['/products', '/compare', '/reviews'];
const LEARN_LINKS = ['/technology', '/support', '/about'];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" aria-label="DUOMI home">
              <Logo light />
            </Link>
            <p>
              DUOMI helps Malaysian homes pick the right robot vacuum — with honest comparisons,
              beginner-friendly technology guides and a smart matcher that takes the guesswork out
              of choosing.
            </p>
          </div>

          <nav className="footer__col" aria-label="Shop">
            <h2 className="footer__heading">Shop</h2>
            <ul>
              {SHOP_LINKS.map((to) => {
                const label = NAV_LINKS.find((l) => l.to === to)?.label ?? to;
                return (
                  <li key={to}>
                    <Link to={to} className="footer__link">
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Learn">
            <h2 className="footer__heading">Learn</h2>
            <ul>
              {LEARN_LINKS.map((to) => {
                const label = NAV_LINKS.find((l) => l.to === to)?.label ?? to;
                return (
                  <li key={to}>
                    <Link to={to} className="footer__link">
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Helpful places">
            <h2 className="footer__heading">Helpful places</h2>
            <ul>
              <li>
                <Link {...sectionLink('/support', 'faq')} className="footer__link">
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/support', 'user-guide')} className="footer__link">
                  User guide
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/about', 'contact')} className="footer__link">
                  Contact form
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/about', 'credits')} className="footer__link">
                  Image &amp; asset credits
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="footer__notice">
          DUOMI is a fictional brand created for the LEM313 Assignment 2 website project
          (Group 16). Product prices, ratings and reviews are simulated for educational purposes;
          no real products are sold and no payments are processed.
        </p>

        <div className="footer__bottom">
          <p>© 2026 DUOMI · LEM313 Group 16 coursework project</p>
          <p>Built with React, TypeScript and Vite · Deployed on GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
