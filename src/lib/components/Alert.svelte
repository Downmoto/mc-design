<script lang="ts">
  import { useAccent } from '../accent-context.svelte.js';
  import type { AlertProps } from './alert.types.js';

  let {
    children,
    class: className = '',
    accent,
    leadingIcon,
    size = 'standard',
    title,
    tone = 'neutral',
    ...attributes
  }: AlertProps = $props();

  const resolvedAccent = useAccent(() => accent);
</script>

<div
  {...attributes}
  class={`mc-alert ${className}`.trim()}
  {@attach resolvedAccent.attach}
  style:--mc-colour-interactive={resolvedAccent.hex}
  style:--mc-colour-on-interactive={resolvedAccent.foreground}
  data-size={size}
  data-tone={tone}
>
  {#if leadingIcon}
    <span class="mc-alert__icon" aria-hidden="true">
      {@render leadingIcon()}
    </span>
  {/if}
  <div class="mc-alert__content">
    {#if title}
      <div class="mc-alert__title">{title}</div>
    {/if}
    <div class="mc-alert__message">{@render children()}</div>
  </div>
</div>

<style>
  .mc-alert {
    display: flex;
    align-items: flex-start;
    box-sizing: border-box;
    inline-size: 100%;
    color: var(--mc-colour-text-primary);
    background: var(--mc-colour-surface);
    border-radius: var(--mc-radius-1);
    font-family: var(--mc-typography-body-family);
    font-size: var(--mc-typography-body-size);
    font-weight: var(--mc-typography-body-weight);
    line-height: var(--mc-typography-body-line-height);
  }

  .mc-alert[data-tone='info'] {
    --mc-alert-tone: var(--mc-colour-interactive);
  }
  .mc-alert[data-tone='success'] {
    --mc-alert-tone: var(--mc-colour-success);
  }
  .mc-alert[data-tone='warning'] {
    --mc-alert-tone: var(--mc-colour-warning);
  }
  .mc-alert[data-tone='danger'] {
    --mc-alert-tone: var(--mc-colour-danger);
  }

  .mc-alert:not([data-tone='neutral']) {
    background: color-mix(
      in srgb,
      var(--mc-alert-tone) var(--mc-opacity-feedback-tint),
      var(--mc-colour-surface-low)
    );
  }

  .mc-alert__icon {
    flex: 0 0 auto;
    color: var(--mc-alert-tone, var(--mc-colour-text-secondary));
  }

  .mc-alert__content {
    display: grid;
    min-inline-size: 0;
    gap: var(--mc-space-1);
  }

  .mc-alert__title {
    color: var(--mc-alert-tone, var(--mc-colour-text-primary));
    font-weight: var(--mc-font-weight-bold);
  }

  .mc-alert__message {
    overflow-wrap: anywhere;
  }

  @media (forced-colors: active) {
    .mc-alert__icon {
      color: CanvasText;
    }
  }
</style>
