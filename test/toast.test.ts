import { fireEvent, render, waitFor } from '@testing-library/svelte';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';

import ToastExample from './fixtures/ToastExample.svelte';

describe('Toast', () => {
  it('announces its complete message politely by default', () => {
    const { getByRole } = render(ToastExample);
    const toast = getByRole('status');

    expect(toast).toHaveAttribute('aria-live', 'polite');
    expect(toast).toHaveAttribute('aria-atomic', 'true');
    expect(toast).toHaveTextContent('Project saved');
    expect(toast).toHaveTextContent('The latest changes are available.');
  });

  it('dismisses without moving focus and reports closure', async () => {
    const { getByRole, getByTestId } = render(ToastExample);
    const dismiss = getByRole('button', { name: 'Dismiss notification' });

    dismiss.focus();
    await fireEvent.click(dismiss);

    expect(getByRole('status')).toBeEmptyDOMElement();
    expect(getByTestId('open')).toHaveTextContent('false');
    expect(getByTestId('close-count')).toHaveTextContent('1');
  });

  it('dismisses after the configured timeout', async () => {
    const { getByRole, getByTestId } = render(ToastExample, { timeout: 20 });

    await waitFor(() => {
      expect(getByRole('status')).toBeEmptyDOMElement();
    });
    expect(getByTestId('close-count')).toHaveTextContent('1');
  });

  it.each([0, 25, 40])(
    'resumes after hover and focus pause at %i ms',
    async (elapsed) => {
      vi.useFakeTimers();
      try {
        const { getByRole, getByTestId } = render(ToastExample, {
          timeout: 40,
        });
        const toast = getByRole('status');
        // Advance wall time without firing the pending callback.
        vi.setSystemTime(Date.now() + elapsed);
        await fireEvent.pointerEnter(toast);
        await fireEvent.focusIn(toast);
        await fireEvent.focusOut(toast, { relatedTarget: document.body });
        await vi.advanceTimersByTimeAsync(60);
        expect(toast).not.toBeEmptyDOMElement();
        await fireEvent.pointerLeave(toast);
        await vi.advanceTimersByTimeAsync(40 - elapsed);
        expect(toast).toBeEmptyDOMElement();
        expect(getByTestId('close-count')).toHaveTextContent('1');
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it('supports presentation, accent colour, and native attributes', () => {
    const { container, queryByRole } = render(ToastExample, {
      accent: '#6366f1',
      dismissible: false,
      size: 'compact',
      tone: 'success',
      withIcon: true,
    });
    const toast = container.querySelector('.mc-toast');
    const alert = container.querySelector('.mc-toast__alert');

    expect(toast).toHaveClass('custom-toast');
    expect(toast).toHaveAttribute('data-example', 'saved');
    expect(toast).toHaveAttribute('data-size', 'compact');
    expect(toast).toHaveAttribute('data-tone', 'success');
    expect(alert).toHaveStyle({ '--mc-colour-interactive': '#6366f1' });
    expect(container.querySelector('.mc-alert__icon svg')).toBeInTheDocument();
    expect(
      queryByRole('button', { name: 'Dismiss notification' }),
    ).not.toBeInTheDocument();
  });

  it('has no automatically detectable accessibility violations', async () => {
    const { container } = render(ToastExample, {
      tone: 'warning',
      withIcon: true,
    });
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } },
    });

    expect(results.violations).toEqual([]);
  });
});
