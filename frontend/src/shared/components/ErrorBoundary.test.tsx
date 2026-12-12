import { screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { renderWithProviders } from '@/test/render';

function BrokenContent(): never {
  throw new Error('private crash details');
}

test('shows a safe fallback and lets the user reload after a rendering error', async () => {
  const { user, rerender } = renderWithProviders(
    <ErrorBoundary>
      <p>Application content</p>
    </ErrorBoundary>,
  );
  expect(screen.getByText('Application content')).toBeVisible();

  rerender(
    <ErrorBoundary>
      <BrokenContent />
    </ErrorBoundary>,
  );
  expect(screen.getByRole('heading', { name: 'Something went wrong' })).toHaveFocus();
  expect(screen.queryByText('private crash details')).not.toBeInTheDocument();
  expect(screen.queryByText('Application content')).not.toBeInTheDocument();

  const reload = vi.fn();
  vi.stubGlobal('window', Object.create(window, { location: { value: { reload } } }));
  try {
    await user.tab();
    expect(screen.getByRole('button', { name: 'Reload page' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(reload).toHaveBeenCalledOnce();
  } finally {
    vi.unstubAllGlobals();
  }
});
