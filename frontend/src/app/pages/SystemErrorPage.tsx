import Link from '@mui/material/Link';
import { isRouteErrorResponse, Link as RouterLink, useRouteError } from 'react-router';

import { paths } from '@/config/paths';
import { ErrorState } from '@/shared/components/ErrorState';

export function SystemErrorPage() {
  const error = useRouteError();
  const message =
    isRouteErrorResponse(error) && error.status === 404
      ? 'The requested page could not be found.'
      : 'An unexpected error occurred. Please try again.';

  return (
    <ErrorState
      message={message}
      action={
        <Link component={RouterLink} to={paths.home}>
          Return home
        </Link>
      }
    />
  );
}
