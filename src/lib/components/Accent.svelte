<script lang="ts">
  import { provideAccent } from '../accent-context.svelte.js';
  import type { AccentProps } from './accent.types.js';

  let { children, accent }: AccentProps = $props();

  provideAccent(() => accent);
</script>

{@render children()}
