import type { HTMLInputAttributes } from 'svelte/elements';

export type CheckboxSize = 'compact' | 'standard';

type NativeCheckboxAttributes = Omit<
  HTMLInputAttributes,
  'checked' | 'class' | 'size' | 'type'
>;

export type CheckboxProps = NativeCheckboxAttributes & {
  checked?: boolean;
  class?: string;
  accent?: string;
  error?: string;
  indeterminate?: boolean;
  label: string;
  size?: CheckboxSize;
};
