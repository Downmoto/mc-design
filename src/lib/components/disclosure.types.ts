import type { Snippet } from 'svelte';
import type { HTMLDetailsAttributes } from 'svelte/elements';

export type DisclosureSize = 'compact' | 'standard';

type NativeDetailsAttributes = Omit<
  HTMLDetailsAttributes,
  'children' | 'class' | 'open'
>;

export type DisclosureProps = NativeDetailsAttributes & {
  children: Snippet;
  class?: string;
  accent?: string;
  open?: boolean;
  size?: DisclosureSize;
  summary: string;
};
