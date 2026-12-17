import type { HTMLTextareaAttributes } from 'svelte/elements';

export type TextAreaSize = 'compact' | 'standard';

type NativeTextAreaAttributes = Omit<
  HTMLTextareaAttributes,
  'children' | 'class' | 'value'
>;

export type TextAreaProps = NativeTextAreaAttributes & {
  class?: string;
  accent?: string;
  description?: string;
  error?: string;
  label: string;
  size?: TextAreaSize;
  value?: string;
};
