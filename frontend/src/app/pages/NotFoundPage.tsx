import Link from '@mui/material/Link';
import { Link as RouterLink } from 'react-router';

import { paths } from '@/config/paths';
import { ErrorState } from '@/shared/components/ErrorState';

export function NotFoundPage() {
  return (
    <ErrorState
      title="Page not found"
      message="The page you requested does not exist."
      action={
        <Link component={RouterLink} to={paths.home}>
          Return home
        </Link>
      }
    />
  );
}
