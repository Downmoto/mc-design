import type { Snippet } from 'svelte';
import type { HTMLSelectAttributes } from 'svelte/elements';

export type SelectSize = 'compact' | 'standard';

type NativeSelectAttributes = Omit<
  HTMLSelectAttributes,
  'children' | 'class' | 'size' | 'value'
>;

export type SelectProps = NativeSelectAttributes & {
  children: Snippet;
  class?: string;
  accent?: string;
  description?: string;
  error?: string;
  label: string;
  size?: SelectSize;
  value?: string;
};
