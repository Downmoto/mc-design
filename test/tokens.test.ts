import { describe, expect, it } from 'vitest';

import source from '../tokens/tokens.json';
import {
  generateCss,
  validateTokenSource,
} from '../scripts/generate-tokens.mjs';

describe('token source validation', () => {
  it('accepts the canonical source and verifies theme contrast', () => {
    expect(() => validateTokenSource(source)).not.toThrow();
  });

  it('rejects duplicate token names', () => {
    const invalid = structuredClone(source);
    invalid.foundation.push(invalid.foundation[0]);

    expect(() => validateTokenSource(invalid)).toThrow(/duplicate token/);
  });

  it('rejects token names repeated across layers', () => {
    const invalid = structuredClone(source);
    invalid.semantic.light[0].name = invalid.foundation[0].name;
    invalid.semantic.dark[0].name = invalid.foundation[0].name;

    expect(() => validateTokenSource(invalid)).toThrow(/duplicate token/);
  });

  it('rejects missing references', () => {
    const invalid = structuredClone(source);
    invalid.semantic.light[0].value = '{brand-missing}';

    expect(() => validateTokenSource(invalid)).toThrow(/missing token/);
  });

  it('rejects incomplete theme mappings', () => {
    const invalid = structuredClone(source);
    invalid.semantic.dark.pop();

    expect(() => validateTokenSource(invalid)).toThrow(
      /same semantic token names/,
    );
  });

  it('uses the neutral palette in both themes', () => {
    const validated = validateTokenSource(source);
    const css = generateCss(source, validated);
    expect(css).not.toContain('data-mc-product');
    for (const theme of ['light', 'dark'] as const) {
      const tokens = validated.resolvedThemes[theme];
      expect(tokens.get('colour-interactive')?.value).toBe(
        tokens.get('colour-text-primary')?.value,
      );
      expect(tokens.get('colour-background')?.value).toBe(
        theme === 'light' ? '#f8f9fa' : '#212529',
      );
    }
  });

  it('rejects low contrast on raised surfaces', () => {
    const invalid = structuredClone(source);
    invalid.semantic.dark.find(
      (t) => t.name === 'colour-surface-highest',
    )!.value = '#ffffff';
    expect(() => validateTokenSource(invalid)).toThrow(
      /colour-text-primary on colour-surface-highest/,
    );
  });

  it('keeps raw foundation colours out of component styles', () => {
    const componentFiles = import.meta.glob(
      '../src/lib/components/**/*.svelte',
      { eager: true, import: 'default', query: '?raw' },
    ) as Record<string, string>;
    const componentStyles = Object.values(componentFiles).join('\n');
    expect(Object.keys(componentFiles).length).toBeGreaterThan(0);
    expect(componentStyles).toContain('var(--mc-');

    const rawColours = [
      ...new Set(
        source.foundation.flatMap((token) =>
          token.type === 'colour' && typeof token.value === 'string'
            ? token.value.toLowerCase()
            : [],
        ),
      ),
    ];

    for (const colour of rawColours) {
      expect(componentStyles.toLowerCase()).not.toContain(colour);
    }
  });
});
