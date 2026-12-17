<script lang="ts">
  import MenuGroup from './MenuGroup.svelte';
  import { setMenuRadioContext } from './menu-context.js';
  import type { MenuRadioGroupProps } from './menu.types.js';

  const generatedId = $props.id();
  let { id, value = $bindable(''), ...group }: MenuRadioGroupProps = $props();

  setMenuRadioContext({
    getValue: () => value,
    setValue: (nextValue) => (value = nextValue),
  });
</script>

<MenuGroup {...group} id={id ?? `${generatedId}-radio-group`} />
