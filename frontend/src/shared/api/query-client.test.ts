import { MutationObserver } from '@tanstack/react-query';
import { AxiosError, CanceledError } from 'axios';
import { expect, test, vi } from 'vitest';

import { queryClient } from './query-client';

function httpError(status: number) {
  return Object.assign(new AxiosError('HTTP request failed'), { response: { status } });
}

function shouldRetry(failureCount: number, error: Error) {
  const retry = queryClient.getDefaultOptions().queries?.retry;
  if (typeof retry !== 'function') throw new Error('Expected an error-aware query retry policy');
  return retry(failureCount, error);
}

test.each([
  { label: 'network', error: new AxiosError('Offline', 'ERR_NETWORK') },
  ...[502, 503, 504].map((status) => ({ label: String(status), error: httpError(status) })),
])('retries $label at most twice', ({ error }) => {
  expect([0, 1, 2].map((count) => shouldRetry(count, error))).toEqual([true, true, false]);
});

test.each([
  ...[400, 401, 403, 404, 409, 422, 429, 500, 501].map((status) => ({
    label: String(status),
    error: httpError(status),
  })),
  { label: 'timeout', error: new AxiosError('Timed out', 'ETIMEDOUT') },
  { label: 'cancellation', error: new CanceledError() },
  { label: 'unexpected error', error: new Error('Unexpected failure') },
])('does not retry $label', ({ error }) => {
  expect(shouldRetry(0, error)).toBe(false);
});

test('runs a failing mutation only once even for a retryable query error', async () => {
  const error = httpError(503);
  const mutationFn = vi.fn().mockRejectedValue(error);
  const observer = new MutationObserver(queryClient, {
    mutationFn,
    retryDelay: 0,
    networkMode: 'always',
  });

  try {
    await expect(observer.mutate(undefined)).rejects.toBe(error);
    expect(mutationFn).toHaveBeenCalledTimes(1);
  } finally {
    observer.reset();
    queryClient.clear();
  }
});
