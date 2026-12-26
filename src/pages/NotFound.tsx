import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { Icon } from '../components/Icons';

export function NotFound() {
  const { t } = useI18n();
  return (
    <section className="notfound">
      <div className="container">
        <span className="notfound__icon">
          <Icon name="bot" size={52} />
        </span>
        <h1>{t('notfound.title')}</h1>
        <p>{t('notfound.text')}</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn-primary">
            {t('notfound.home')}
          </Link>
          <Link to="/products" className="btn btn-outline">
            {t('notfound.products')}
          </Link>
        </div>
      </div>
    </section>
  );
}
