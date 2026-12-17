import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

export type ContainerProps<T extends HTMLElement = HTMLElement> = Omit<
  HTMLAttributes<T>,
  'children' | 'class'
> & {
  children?: Snippet;
  class?: string;
};
