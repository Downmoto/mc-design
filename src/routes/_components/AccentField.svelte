<script lang="ts">
  import PaletteIcon from 'phosphor-svelte/lib/PaletteIcon';
  import { TextInput } from '#lib/index.js';
  import { isHexColour } from '#lib/accent-context.svelte.js';

  let {
    value = $bindable(''),
    compact = false,
    onchange,
  }: {
    value?: string;
    compact?: boolean;
    onchange?: (hex: string) => void;
  } = $props();

  let draft = $derived(value);
  const expanded = $derived(
    value.length <= 5 ? value.replace(/[\da-f]/gi, '$&$&') : value,
  );

  function commit(hex: string) {
    draft = hex;
    if (hex && !isHexColour(hex)) return;
    value = hex;
    onchange?.(hex);
  }
</script>

<div class="accent-field" class:global-control={compact}>
  <TextInput
    label="Accent"
    size={compact ? 'compact' : 'standard'}
    placeholder="Hex accent"
    value={draft}
    oninput={(event) => commit(event.currentTarget.value.trim())}
    onblur={() => (draft = value)}
    aria-invalid={!!draft && !isHexColour(draft)}
    spellcheck={false}
    autocomplete="off"
    maxlength={9}
  />
  <div class="picker">
    {#if value}
      <span class="swatch" style:background-color={value}></span>
    {:else}
      <PaletteIcon aria-hidden="true" />
    {/if}
    <input
      type="color"
      aria-label="Choose accent colour"
      title="Choose accent colour"
      value={expanded.slice(0, 7) || '#6366f1'}
      oninput={(event) => commit(event.currentTarget.value + expanded.slice(7))}
    />
  </div>
</div>

<style>
  .accent-field {
    position: relative;
    min-inline-size: 0;
    --picker-size: var(--mc-size-control-standard);
  }

  .global-control {
    --picker-size: var(--mc-size-control-compact);
  }

  .accent-field :global(.mc-text-input__control) {
    padding-inline-start: var(--picker-size);
    padding-inline-end: var(--mc-space-1);
  }

  .picker {
    position: absolute;
    inset-inline-start: 0;
    inset-block-end: 0;
    display: grid;
    place-items: center;
    inline-size: var(--picker-size);
    block-size: var(--picker-size);
    color: var(--mc-colour-text-primary);
    border-radius: var(--mc-radius-1);
  }

  .picker:has(:focus-visible) {
    outline: var(--mc-border-width-emphasised) solid
      var(--mc-colour-text-primary);
  }

  .picker input {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    min-block-size: 0;
    padding: 0;
    opacity: 0;
    cursor: pointer;
  }

  .swatch,
  .picker :global(svg) {
    inline-size: var(--mc-size-icon-standard);
    block-size: var(--mc-size-icon-standard);
    border-radius: 50%;
  }

  @media (forced-colors: active) {
    .picker input {
      opacity: 1;
    }
  }
</style>
