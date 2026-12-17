import { render } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import AccentButton from './fixtures/AccentButton.svelte';
import { accentColours } from '../src/lib/accent-context.svelte.js';
import { applyTheme } from '../src/lib/theme.js';

afterEach(() => {
  vi.restoreAllMocks();
  document.documentElement.removeAttribute('data-mc-theme');
});

describe('Accent', () => {
  it('warns for low contrast without changing the colour and follows theme changes', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    applyTheme('dark');
    const { getByRole, rerender } = render(AccentButton, { accent: '#fff' });
    const button = getByRole('button', { name: 'Save changes' });
    expect(warn).not.toHaveBeenCalled();
    applyTheme('light');
    await tick();
    await tick();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('#fff'));
    expect(button).toHaveStyle({
      '--mc-colour-interactive': '#fff',
      '--mc-colour-on-interactive': '#212529',
    });
    await rerender({ accent: '#212529' });
    expect(button).toHaveStyle({
      '--mc-colour-interactive': '#212529',
      '--mc-colour-on-interactive': '#f8f9fa',
    });
  });

  it('checks actual surfaces and chooses legible ink for midtones', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const target = document.createElement('div');
    target.style.backgroundColor = '#ffffff';
    document.body.append(target);
    const { getByRole } = render(AccentButton, {
      target,
      props: { accent: '#fff' },
    });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('on #ffffff'));
    expect(getByRole('button', { name: 'Save changes' })).toHaveStyle({
      '--mc-colour-on-interactive': '#212529',
    });
    expect(accentColours('#6366f1', '#343a40').inkRatio).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(accentColours('#fff3', '#212529').ink).not.toBe(
      accentColours('#fff3', '#ffffff').ink,
    );
    target.remove();
  });

  it('accepts shorthand and alpha and falls back to the provider for invalid input', async () => {
    const { getByRole, rerender } = render(AccentButton, {
      accent: '#FfFa',
      buttonAccent: '#ABCDffff',
    });
    const button = getByRole('button', { name: 'Save changes' });
    expect(button).toHaveStyle({ '--mc-colour-interactive': '#ABCDffff' });
    await rerender({ accent: '#FfFa', buttonAccent: 'red; background: red' });
    expect(button).toHaveStyle({ '--mc-colour-interactive': '#FfFa' });
    await rerender({ accent: '', buttonAccent: 'website' });
    expect(button.style.getPropertyValue('--mc-colour-interactive')).toBe('');
  });
});
