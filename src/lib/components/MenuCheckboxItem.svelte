<script lang="ts">
  import MenuChoice from './internal/MenuChoice.svelte';
  import type { MenuCheckboxItemProps } from './menu.types.js';

  let { checked = $bindable(false), ...item }: MenuCheckboxItemProps = $props();
</script>

<MenuChoice
  {...item}
  role="menuitemcheckbox"
  {checked}
  choose={() => (checked = !checked)}
/>
