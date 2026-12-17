<script lang="ts">
  import { Disclosure, type DisclosureSize } from '../../src/lib/index.js';

  let {
    accent,
    initialOpen = false,
    size = 'standard',
  }: {
    accent?: string;
    initialOpen?: boolean;
    size?: DisclosureSize;
  } = $props();

  let open = $state(false);

  $effect(() => {
    open = initialOpen;
  });
</script>

<Disclosure
  summary="Project details"
  {accent}
  {size}
  bind:open
  class="custom-disclosure"
  data-example="project"
>
  <p>Project content</p>
</Disclosure>

<output data-testid="open">{open}</output>
