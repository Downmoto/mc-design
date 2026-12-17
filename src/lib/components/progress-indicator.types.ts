import type { HTMLProgressAttributes } from 'svelte/elements';

export type ProgressIndicatorSize = 'compact' | 'standard';

type NativeProgressAttributes = Omit<
  HTMLProgressAttributes,
  'class' | 'max' | 'value'
>;

export type ProgressIndicatorProps = NativeProgressAttributes & {
  class?: string;
  accent?: string;
  label: string;
  max?: number;
  showValue?: boolean;
  size?: ProgressIndicatorSize;
  value?: number;
};
