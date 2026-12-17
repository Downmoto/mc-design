import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

export type TabsSize = 'compact' | 'standard';

export interface TabItem {
  disabled?: boolean;
  label: string;
  value: string;
}

type NativeDivAttributes = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'class'
>;

export type TabsProps = NativeDivAttributes & {
  children: Snippet<[value: string]>;
  class?: string;
  accent?: string;
  label: string;
  size?: TabsSize;
  tabs: TabItem[];
  value?: string;
};
