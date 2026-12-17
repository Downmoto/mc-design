<script lang="ts">
  import CheckIcon from 'phosphor-svelte/lib/CheckIcon';

  import { Badge, type BadgeProps } from '#lib/index.js';

  let {
    accent,
    size = 'standard',
    tone = 'neutral',
    withIcon = false,
  }: Pick<BadgeProps, 'accent' | 'size' | 'tone'> & {
    withIcon?: boolean;
  } = $props();
</script>

<Badge
  class="custom-badge"
  data-example="release"
  {accent}
  {size}
  {tone}
  leadingIcon={withIcon ? icon : undefined}
>
  Released
</Badge>

{#snippet icon()}
  <CheckIcon />
{/snippet}
