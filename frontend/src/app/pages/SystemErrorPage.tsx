import Link from '@mui/material/Link';
import { isRouteErrorResponse, Link as RouterLink, useRouteError } from 'react-router';

import { paths } from '@/config/paths';
import { normalizeApiError, type ApiError } from '@/shared/api/errors';
import { ErrorState } from '@/shared/components/ErrorState';

const httpMessages: Partial<Record<number, string>> = {
  400: 'The request was invalid. Check your input and try again.',
  401: 'You need to sign in to continue.',
  403: 'You do not have permission to access this resource.',
  404: 'The requested resource could not be found.',
  409: 'The request conflicts with the current state. Refresh the page and try again.',
  422: 'Some information could not be accepted. Check your input and try again.',
  429: 'Too many requests. Wait a moment before trying again.',
};

function getErrorMessage(error: ApiError): string {
  switch (error.kind) {
    case 'http':
      return (
        httpMessages[error.status] ??
        (error.status >= 500 && error.status < 600
          ? 'The service could not complete the request. Try again later.'
          : 'The request could not be completed. Please try again.')
      );
    case 'network':
      return 'Could not reach the service. Check your connection and try again.';
    case 'timeout':
      return 'The request took too long. Please try again.';
    case 'cancelled':
      return 'The request was stopped before it finished.';
    case 'unexpected':
      return 'An unexpected error occurred. Please try again.';
  }
}

export function SystemErrorPage() {
  const error = useRouteError();
  const failure: ApiError = isRouteErrorResponse(error)
    ? { kind: 'http', status: error.status }
    : normalizeApiError(error);

  return (
    <ErrorState
      title={failure.kind === 'cancelled' ? 'Request canceled' : 'Something went wrong'}
      message={getErrorMessage(failure)}
      action={
        <Link component={RouterLink} to={paths.home}>
          Return home
        </Link>
      }
    />
  );
}
