import { QueryClient } from '@tanstack/react-query';

import { normalizeApiError } from './errors';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (failureCount >= 2) return false;

        const failure = normalizeApiError(error);
        return (
          failure.kind === 'network' ||
          (failure.kind === 'http' && [502, 503, 504].includes(failure.status))
        );
      },
    },
    mutations: {
      retry: false,
    },
  },
});
