<script lang="ts">
  import type { SidebarRegionProps } from './sidebar.types.js';

  let {
    children,
    class: className = '',
    ...attributes
  }: SidebarRegionProps = $props();
</script>

<footer {...attributes} class={`mc-sidebar-footer ${className}`.trim()}>
  {#if children}{@render children()}{/if}
</footer>

<style>
  .mc-sidebar-footer {
    grid-row: 3;
  }
</style>
