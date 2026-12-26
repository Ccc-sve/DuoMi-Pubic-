import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Icon } from './Icons';
import type { IconName } from './Icons';
import { sectionLink } from './ScrollToTop';
import { useI18n } from '../i18n';

const SOCIALS: { icon: IconName; key: string; href: string }[] = [
  { icon: 'facebook', key: 'social.facebook', href: 'https://www.facebook.com/duomi' },
  { icon: 'instagram', key: 'social.instagram', href: 'https://www.instagram.com/duomi' },
  { icon: 'tiktok', key: 'social.tiktok', href: 'https://www.tiktok.com/@duomi' },
  { icon: 'youtube', key: 'social.youtube', href: 'https://www.youtube.com/@duomi' },
];

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/">
              <Logo light />
            </Link>
            <p>{t('footer.blurb')}</p>
            <address className="footer__contact">
              <p>{t('about.address')}</p>
              <p>
                <a href="mailto:hello@duomi.com">hello@duomi.com</a>
              </p>
              <p>
                <a href="tel:+60301234567">+60 3-0123 4567</a>
              </p>
            </address>
            <ul className="footer__socials" aria-label={t('footer.follow')}>
              {SOCIALS.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(social.key)}
                  >
                    <Icon name={social.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer__col" aria-label={t('footer.shop')}>
            <h2 className="footer__heading">{t('footer.shop')}</h2>
            <ul>
              <li>
                <Link to="/products" className="footer__link">{t('nav.products')}</Link>
              </li>
              <li>
                <Link to="/compare" className="footer__link">{t('nav.compare')}</Link>
              </li>
              <li>
                <Link to="/reviews" className="footer__link">{t('nav.reviews')}</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label={t('footer.learn')}>
            <h2 className="footer__heading">{t('footer.learn')}</h2>
            <ul>
              <li>
                <Link to="/technology" className="footer__link">{t('nav.technology')}</Link>
              </li>
              <li>
                <Link to="/support" className="footer__link">{t('nav.support')}</Link>
              </li>
              <li>
                <Link to="/about" className="footer__link">{t('nav.about')}</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label={t('footer.help')}>
            <h2 className="footer__heading">{t('footer.help')}</h2>
            <ul>
              <li>
                <Link {...sectionLink('/support', 'faq')} className="footer__link">
                  {t('footer.faq')}
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/support', 'user-guide')} className="footer__link">
                  {t('footer.guide')}
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/support', 'warranty')} className="footer__link">
                  {t('footer.warranty')}
                </Link>
              </li>
              <li>
                <Link {...sectionLink('/about', 'contact')} className="footer__link">
                  {t('footer.contact')}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>{t('footer.rights')}</p>
          <p>{t('footer.deliveryNote')}</p>
        </div>
      </div>
    </footer>
  );
}
