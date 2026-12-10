import { AxiosError, CanceledError } from 'axios';
import { expect, test } from 'vitest';

import { normalizeApiError } from './errors';

test('keeps HTTP status without copying sensitive backend details', () => {
  const data = { detail: 'private backend detail' };
  const error = Object.assign(new AxiosError('raw backend error'), {
    response: { status: 422, data },
  });

  expect(normalizeApiError(error)).toEqual({ kind: 'http', status: 422 });
  expect(error.response.data).toBe(data);
});

test.each([
  [new AxiosError('Offline', 'ERR_NETWORK'), 'network'],
  [new AxiosError('Timed out', 'ECONNABORTED'), 'timeout'],
  [new AxiosError('Timed out', 'ETIMEDOUT'), 'timeout'],
  [new CanceledError(), 'cancelled'],
  [new AxiosError('Aborted', 'ERR_CANCELED'), 'cancelled'],
  [new DOMException('Aborted', 'AbortError'), 'cancelled'],
  [new AxiosError('Invalid option', 'ERR_BAD_OPTION'), 'unexpected'],
  [new Error('Unknown failure'), 'unexpected'],
  [null, 'unexpected'],
])('classifies %s as %s', (error, kind) => {
  expect(normalizeApiError(error)).toEqual({ kind });
});
