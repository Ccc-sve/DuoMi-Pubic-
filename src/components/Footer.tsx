import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Icon } from './Icons';
import type { IconName } from './Icons';
import { sectionLink } from './ScrollToTop';
import { NAV_LINKS } from './Navbar';

const SHOP_LINKS = ['/products', '/compare', '/reviews'];
const LEARN_LINKS = ['/technology', '/support', '/about'];

const SOCIALS: { icon: IconName; label: string; href: string }[] = [
  { icon: 'facebook', label: 'Duomi on Facebook', href: 'https://www.facebook.com/duomi' },
  { icon: 'instagram', label: 'Duomi on Instagram', href: 'https://www.instagram.com/duomi' },
  { icon: 'tiktok', label: 'Duomi on TikTok', href: 'https://www.tiktok.com/@duomi' },
  { icon: 'youtube', label: 'Duomi on YouTube', href: 'https://www.youtube.com/@duomi' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/">
              <Logo light />
            </Link>
            <p>
              Duomi helps Malaysian homes pick the right robot vacuum — with honest comparisons,
              plain-language technology guides and a smart matcher that takes the guesswork out
              of choosing.
            </p>
            <address className="footer__contact">
              <p>Level 8, Menara Duomi, Jalan Contoh, 50000 Kuala Lumpur, Malaysia</p>
              <p>
                <a href="mailto:hello@duomi.com">hello@duomi.com</a>
              </p>
              <p>
                <a href="tel:+60301234567">+60 3-0123 4567</a>
              </p>
            </address>
            <ul className="footer__socials" aria-label="Follow Duomi">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon name={social.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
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

          <nav className="footer__col" aria-label="Get help">
            <h2 className="footer__heading">Get help</h2>
            <ul>
              <li>
                <Link {...sectionLink('/support', 'faq')} className="footer__link">
                  Questions and answers
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/support', 'user-guide')} className="footer__link">
                  User guide
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/support', 'warranty')} className="footer__link">
                  Warranty
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/about', 'contact')} className="footer__link">
                  Contact us
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Duomi. All rights reserved.</p>
          <p>Prices are in Malaysian ringgit. Delivery costs RM12 — free when you spend RM200 or more.</p>
        </div>
      </div>
    </footer>
  );
}
