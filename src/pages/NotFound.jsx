import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="not-found">
      <div className="empty-state">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The study room you are looking for may have moved, expired, or never existed.</p>
        <Link className="button" to="/">Back to Home</Link>
      </div>
    </section>
  );
}
