<script lang="ts">
  import { Tabs, type TabItem, type TabsSize } from '../../src/lib/index.js';

  let {
    accent,
    initialValue = 'overview',
    size = 'standard',
    tabs = [
      { label: 'Overview', value: 'overview' },
      { label: 'Activity', value: 'activity' },
      { disabled: true, label: 'Settings', value: 'settings' },
    ],
  }: {
    accent?: string;
    initialValue?: string;
    size?: TabsSize;
    tabs?: TabItem[];
  } = $props();

  let value = $state('');

  $effect(() => {
    if (!value) value = initialValue;
  });
</script>

<Tabs
  label="Project sections"
  {tabs}
  {size}
  {accent}
  bind:value
  class="custom-tabs"
  data-example="project"
>
  {#snippet children(selected)}
    <p>{selected} panel</p>
  {/snippet}
</Tabs>

<output data-testid="value">{value}</output>
