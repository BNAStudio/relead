import { Link } from 'react-router';
import { paths } from '@/app/router/paths';

export default function NotFoundPage() {
  return (
    <main aria-labelledby="not-found-title">
      <h1 id="not-found-title">Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link to={paths.home}>Return home</Link>
    </main>
  );
}
