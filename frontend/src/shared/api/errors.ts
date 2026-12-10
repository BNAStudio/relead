import { isAxiosError, isCancel } from 'axios';

export type ApiError =
  { kind: 'http'; status: number } | { kind: 'network' | 'timeout' | 'cancelled' | 'unexpected' };

export function normalizeApiError(error: unknown): ApiError {
  if (isCancel(error) || (error instanceof DOMException && error.name === 'AbortError')) {
    return { kind: 'cancelled' };
  }

  if (isAxiosError(error)) {
    if (error.code === 'ERR_CANCELED') return { kind: 'cancelled' };
    if (error.response) return { kind: 'http', status: error.response.status };
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') return { kind: 'timeout' };
    if (error.code === 'ERR_NETWORK') return { kind: 'network' };
  }

  return { kind: 'unexpected' };
}
