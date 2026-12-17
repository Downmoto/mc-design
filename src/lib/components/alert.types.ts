import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

export type AlertSize = 'compact' | 'standard';
export type AlertTone = 'danger' | 'info' | 'neutral' | 'success' | 'warning';

type NativeDivAttributes = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class' | 'title'
>;

export type AlertProps = NativeDivAttributes & {
  children: Snippet;
  class?: string;
  accent?: string;
  leadingIcon?: Snippet;
  size?: AlertSize;
  title?: string;
  tone?: AlertTone;
};
