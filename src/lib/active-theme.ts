import { createSubscriber } from 'svelte/reactivity';

const subscribe = createSubscriber((update) => {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, {
    attributes: true,
    subtree: true,
    attributeFilter: ['data-mc-theme'],
  });
  const media = window.matchMedia?.('(prefers-color-scheme: light)');
  media?.addEventListener('change', update);
  return () => {
    observer.disconnect();
    media?.removeEventListener('change', update);
  };
});

export function activeTheme(node?: Element): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'dark';
  subscribe();
  const setting = (node ?? document.documentElement)
    .closest('[data-mc-theme]')
    ?.getAttribute('data-mc-theme');
  return setting === 'light' ||
    (setting === 'system' &&
      window.matchMedia?.('(prefers-color-scheme: light)').matches)
    ? 'light'
    : 'dark';
}
