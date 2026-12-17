<script lang="ts">
  import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircleIcon';
  import InfoIcon from 'phosphor-svelte/lib/InfoIcon';
  import WarningIcon from 'phosphor-svelte/lib/WarningIcon';
  import XCircleIcon from 'phosphor-svelte/lib/XCircleIcon';
  import type { AlertTone } from '#lib/index.js';

  let { tone }: { tone: AlertTone } = $props();
  const icons = {
    neutral: InfoIcon,
    info: InfoIcon,
    success: CheckCircleIcon,
    warning: WarningIcon,
    danger: XCircleIcon,
  };
  const Icon = $derived(icons[tone]);
</script>

<Icon />
