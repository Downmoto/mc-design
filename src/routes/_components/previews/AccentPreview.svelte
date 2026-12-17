<script lang="ts">
  import { Button, Accent } from '#lib/index.js';
</script>

<div class="accent-preview">
  <Accent accent="#6366f1">
    <Button size="compact">Save</Button>
    <Button size="compact" accent="#0d9488">Apply</Button>
  </Accent>
</div>

<style>
  .accent-preview {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--mc-space-2);
  }
</style>
