<script lang="ts">
  import { Status, type StatusProps } from '#lib/index.js';

  let {
    accent,
    label = 'Available',
    size = 'standard',
    tone = 'neutral',
  }: Pick<StatusProps, 'accent' | 'size' | 'tone'> & {
    label?: string;
  } = $props();
</script>

<Status
  class="custom-status"
  data-example="availability"
  {accent}
  {size}
  {tone}
>
  {label}
</Status>
