<script lang="ts">
  import { useAccent } from '../accent-context.svelte.js';
  import { ariaIds } from './internal/aria.js';
  import type { TextInputProps } from './text-input.types.js';

  const generatedId = $props.id();

  let {
    'aria-describedby': ariaDescribedby,
    'aria-invalid': ariaInvalid,
    class: className = '',
    accent,
    description = '',
    disabled = false,
    error = '',
    id,
    label,
    leadingIcon,
    readonly = false,
    required = false,
    size = 'standard',
    trailingIcon,
    type = 'text',
    value = $bindable(),
    ...attributes
  }: TextInputProps = $props();

  const resolvedAccent = useAccent(() => accent);
  let inputId = $derived(id ?? `${generatedId}-control`);
  let message = $derived(error || description);
  let messageId = $derived(`${inputId}-message`);
  let describedBy = $derived(
    ariaIds(ariaDescribedby, message ? messageId : undefined),
  );
</script>

<div
  class={`mc-text-input ${className}`.trim()}
  data-disabled={disabled || undefined}
  data-error={Boolean(error) || undefined}
  data-leading-icon={Boolean(leadingIcon) || undefined}
  {@attach resolvedAccent.attach}
  style:--mc-colour-interactive={resolvedAccent.hex}
  style:--mc-colour-on-interactive={resolvedAccent.foreground}
  data-readonly={readonly || undefined}
  data-size={size}
  data-trailing-icon={Boolean(trailingIcon) || undefined}
>
  <label class="mc-text-input__label" for={inputId}>
    <span>{label}</span>
    {#if required}
      <span class="mc-text-input__required" aria-hidden="true">*</span>
    {/if}
  </label>
  <div class="mc-text-input__control-shell">
    {#if leadingIcon}
      <span
        class="mc-text-input__icon"
        data-position="leading"
        aria-hidden="true"
      >
        {@render leadingIcon()}
      </span>
    {/if}
    <input
      {...attributes}
      class="mc-text-input__control"
      id={inputId}
      {type}
      {disabled}
      {readonly}
      {required}
      bind:value
      aria-describedby={describedBy}
      aria-invalid={error ? 'true' : ariaInvalid}
    />
    {#if trailingIcon}
      <span
        class="mc-text-input__icon"
        data-position="trailing"
        aria-hidden="true"
      >
        {@render trailingIcon()}
      </span>
    {/if}
  </div>
  <span
    class="mc-text-input__message"
    data-empty={!message || undefined}
    id={messageId}
    aria-atomic="true"
    aria-live="polite">{message}</span
  >
</div>

<style>
  .mc-text-input {
    --mc-text-input-block-size: var(--mc-size-control-standard);
    --mc-text-input-icon-size: var(--mc-size-icon-standard);
  }

  .mc-text-input[data-size='compact'] {
    --mc-text-input-block-size: var(--mc-size-control-compact);
    --mc-text-input-icon-size: var(--mc-size-icon-compact);
  }

  .mc-text-input__control {
    block-size: var(--mc-text-input-block-size);
    min-block-size: var(--mc-text-input-block-size);
    padding-inline: var(--mc-space-3);
  }

  .mc-text-input[data-leading-icon='true'] .mc-text-input__control {
    padding-inline-start: calc(
      var(--mc-space-3) + var(--mc-text-input-icon-size) + var(--mc-space-2)
    );
  }

  .mc-text-input[data-trailing-icon='true'] .mc-text-input__control {
    padding-inline-end: calc(
      var(--mc-space-3) + var(--mc-text-input-icon-size) + var(--mc-space-2)
    );
  }

  .mc-text-input__icon {
    position: absolute;
    z-index: 1;
    inset-block-start: 50%;
    inline-size: var(--mc-text-input-icon-size);
    block-size: var(--mc-text-input-icon-size);
    color: var(--mc-colour-text-secondary);
    pointer-events: none;
    transform: translateY(-50%);
  }

  .mc-text-input__icon[data-position='leading'] {
    inset-inline-start: var(--mc-space-3);
  }

  .mc-text-input__icon[data-position='trailing'] {
    inset-inline-end: var(--mc-space-3);
  }
</style>
