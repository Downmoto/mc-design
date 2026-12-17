<script lang="ts">
  import type { SidebarRegionProps } from './sidebar.types.js';

  let {
    children,
    class: className = '',
    ...attributes
  }: SidebarRegionProps = $props();
</script>

<header {...attributes} class={`mc-sidebar-header ${className}`.trim()}>
  {#if children}{@render children()}{/if}
</header>

<style>
  .mc-sidebar-header {
    grid-row: 1;
  }
</style>
