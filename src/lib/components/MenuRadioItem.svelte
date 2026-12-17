<script lang="ts">
  import MenuChoice from './internal/MenuChoice.svelte';
  import { getMenuRadioContext } from './menu-context.js';
  import type { MenuRadioItemProps } from './menu.types.js';

  let { value, ...item }: MenuRadioItemProps = $props();
  const group = getMenuRadioContext();
</script>

<MenuChoice
  {...item}
  role="menuitemradio"
  checked={group.getValue() === value}
  choose={() => group.setValue(value)}
/>
