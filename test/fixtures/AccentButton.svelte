<script lang="ts">
  import { Button, Accent } from '../../src/lib/index.js';

  let {
    buttonAccent,
    accent,
  }: {
    buttonAccent?: string;
    accent: string;
  } = $props();
</script>

<Accent {accent}>
  <Button accent={buttonAccent}>Save changes</Button>
  <Button size="icon" aria-label="Add item" title="Add item">
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v12M2 8h12" />
    </svg>
  </Button>
  <Button appearance="link" href="/about">About MemoryCore</Button>
</Accent>
