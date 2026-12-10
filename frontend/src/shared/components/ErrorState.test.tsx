import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import { ErrorState } from '@/shared/components/ErrorState';

test('focuses the error heading and exposes a working recovery action', () => {
  const retry = vi.fn();
  render(
    <ErrorState
      title="Connection lost"
      message="Check your connection and try again."
      action={
        <button type="button" onClick={retry}>
          Try again
        </button>
      }
    />,
  );

  const heading = screen.getByRole('heading', { level: 1, name: 'Connection lost' });
  expect(heading).toHaveFocus();
  expect(heading).toHaveAccessibleDescription('Check your connection and try again.');
  expect(screen.getByRole('main', { name: 'Connection lost' })).toContainElement(heading);

  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(retry).toHaveBeenCalledTimes(1);
});
