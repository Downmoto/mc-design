import { getContext, setContext } from 'svelte';
import { activeTheme } from './active-theme.js';
import { contrastRatio } from './contrast.js';
import { semanticTokens } from './generated/tokens.js';

const key = Symbol('mc-accent');
type AccentResolver = () => string | undefined;

export function isHexColour(value: string): boolean {
  return /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(value);
}

export function expandHex(hex: string): string {
  return hex.length <= 5 ? hex.replace(/[\da-f]/gi, '$&$&') : hex;
}

function resolver(read: AccentResolver): AccentResolver {
  const inherited = getContext<AccentResolver | undefined>(key);
  return () => {
    const local = read()?.trim();
    return local && isHexColour(local) ? local : inherited?.();
  };
}

export function provideAccent(read: AccentResolver) {
  setContext(key, resolver(read));
}

function composite(channels: number[], alpha: number, base: string) {
  return (
    '#' +
    channels
      .map((channel, index) => {
        const offset = 1 + index * 2;
        const under = parseInt(base.slice(offset, offset + 2), 16);
        return Math.round(channel * alpha + under * (1 - alpha))
          .toString(16)
          .padStart(2, '0');
      })
      .join('')
  );
}

// Solid CSS surfaces may be translucent or returned as color(srgb …) after color-mix.
function surfaceColour(node: Element | null, fallback: string): string {
  for (let element = node; element; element = element.parentElement) {
    const css = getComputedStyle(element).backgroundColor;
    if (!/^(rgba?\(|color\(srgb )/.test(css)) continue;
    const channels = css.match(/[\d.]+/g)?.map(Number);
    if (!channels || channels.length < 3) continue;
    const alpha = channels[3] ?? 1;
    if (alpha === 0) continue;
    const scale = css.startsWith('color(') ? 255 : 1;
    return composite(
      channels.slice(0, 3).map((c) => c * scale),
      alpha,
      alpha === 1 ? fallback : surfaceColour(element.parentElement, fallback),
    );
  }
  return fallback;
}

export function accentColours(hex: string, surface: string) {
  const rgb = expandHex(hex);
  const fill =
    rgb.length === 9
      ? composite(
          [1, 3, 5].map((i) => parseInt(rgb.slice(i, i + 2), 16)),
          parseInt(rgb.slice(7), 16) / 255,
          surface,
        )
      : rgb;
  const dark = semanticTokens.dark['colour-background'];
  const light = semanticTokens.light['colour-background'];
  let ink: string =
    contrastRatio(fill, dark) > contrastRatio(fill, light) ? dark : light;
  if (contrastRatio(fill, ink) < 4.5) {
    const black = semanticTokens.light['colour-ink-strong'];
    const white = semanticTokens.dark['colour-ink-strong'];
    ink =
      contrastRatio(fill, black) > contrastRatio(fill, white) ? black : white;
  }
  return {
    ink,
    surfaceRatio: contrastRatio(fill, surface),
    inkRatio: contrastRatio(fill, ink),
  };
}

// A single provider can update many components in one render.
const warnings = new Set<string>();

export function useAccent(read: AccentResolver) {
  const resolve = resolver(read);
  const hex = $derived(resolve());
  let surface = $state<string>();
  const colours = $derived(
    hex && surface ? accentColours(hex, surface) : undefined,
  );

  $effect(() => {
    if (!hex || !colours || !surface) return;
    const { surfaceRatio, inkRatio } = colours;
    if (surfaceRatio >= 4.5 && inkRatio >= 4.5) return;
    const pair = hex + surface;
    if (warnings.has(pair)) return;
    warnings.add(pair);
    queueMicrotask(() => warnings.delete(pair));
    console.warn(
      `Accent ${hex} has low contrast. Accent on ${surface} is ${surfaceRatio.toFixed(2)}:1, text on the fill is ${inkRatio.toFixed(2)}:1. Aim for 4.5:1 for text and 3:1 for controls.`,
    );
  });

  return {
    get hex() {
      return hex;
    },
    get foreground() {
      if (!hex) return;
      if (colours) return colours.ink;
      // Before mounting, use the two theme backgrounds for server rendering.
      const light = accentColours(
        hex,
        semanticTokens.light['colour-background'],
      ).ink;
      const dark = accentColours(
        hex,
        semanticTokens.dark['colour-background'],
      ).ink;
      return light === dark ? light : `light-dark(${light}, ${dark})`;
    },
    attach(node: HTMLElement) {
      if (!hex) return;
      const theme = activeTheme(node);
      const filled = node.matches(
        '[data-appearance="primary"],[aria-pressed="true"]',
      );
      const target = filled ? node.parentElement : node;
      surface = surfaceColour(
        target,
        semanticTokens[theme]['colour-background'],
      );
    },
  };
}
