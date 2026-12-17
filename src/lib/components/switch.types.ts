import type { HTMLInputAttributes } from 'svelte/elements';

export type SwitchSize = 'compact' | 'standard';

type NativeSwitchAttributes = Omit<
  HTMLInputAttributes,
  'checked' | 'class' | 'size' | 'type'
>;

export type SwitchProps = NativeSwitchAttributes & {
  checked?: boolean;
  class?: string;
  accent?: string;
  description?: string;
  error?: string;
  label: string;
  size?: SwitchSize;
};
