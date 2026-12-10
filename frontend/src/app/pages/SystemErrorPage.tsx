import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { paths } from '@/app/router/paths';

export function SystemErrorPage() {
  const error = useRouteError();
  const message =
    isRouteErrorResponse(error) && error.status === 404
      ? 'The requested page could not be found.'
      : 'An unexpected error occurred. Please try again.';

  return (
    <main aria-labelledby="route-error-title">
      <h1 id="route-error-title">Something went wrong</h1>
      <p role="status">{message}</p>
      <Link to={paths.home}>Return home</Link>
    </main>
  );
}
