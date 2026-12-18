import { Link } from 'react-router-dom';
import { Icon } from '../components/Icons';

export function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <span className="notfound__icon">
          <Icon name="bot" size={52} />
        </span>
        <h1>404 — this room has already been cleaned</h1>
        <p>
          The page you are looking for rolled under the sofa. Let us guide you back to solid ground.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link to="/products" className="btn btn-outline">
            Browse products
          </Link>
        </div>
      </div>
    </section>
  );
}
