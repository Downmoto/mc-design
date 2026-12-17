import type { HTMLInputAttributes } from 'svelte/elements';

export type NumericInputSize = 'compact' | 'standard';

type NativeNumericInputAttributes = Omit<
  HTMLInputAttributes,
  'class' | 'size' | 'type' | 'value'
>;

export type NumericInputProps = NativeNumericInputAttributes & {
  class?: string;
  accent?: string;
  description?: string;
  error?: string;
  label: string;
  prefix?: string;
  size?: NumericInputSize;
  suffix?: string;
  value?: number;
};
