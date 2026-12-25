import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="eyebrow">ERROR 404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or may have moved.</p>
      <Link className="button-link" to="/communities">Go to communities</Link>
    </section>
  );
}
