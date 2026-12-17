import type { HTMLInputAttributes } from 'svelte/elements';

export type SliderSize = 'compact' | 'standard';

type NativeSliderAttributes = Omit<
  HTMLInputAttributes,
  'class' | 'max' | 'min' | 'size' | 'step' | 'type' | 'value'
>;

export type SliderProps = NativeSliderAttributes & {
  class?: string;
  accent?: string;
  error?: string;
  label: string;
  max?: number;
  min?: number;
  showValue?: boolean;
  size?: SliderSize;
  step?: number;
  suffix?: string;
  value?: number;
};
