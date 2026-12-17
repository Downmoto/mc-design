<script lang="ts">
  import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
  import {
    Alert,
    Button,
    EmptyState,
    Menu,
    MenuItem,
    MenuSeparator,
    ProgressIndicator,
    Status,
    Table,
    Toggle,
    Typography,
  } from '#lib/index.js';
  import type { Job } from './jobs.js';
  import Artwork from './Artwork.svelte';
  let { jobs = $bindable(), create }: { jobs: Job[]; create: () => void } =
    $props();
  let pending = $state(false);
  const visible = $derived(jobs.filter((job) => !pending || !job.done));
  const total = $derived(jobs.reduce((sum, job) => sum + job.copies, 0));
  const completed = $derived(
    jobs.reduce((sum, job) => sum + (job.done ? job.copies : 0), 0),
  );
</script>

<header class="scene-heading">
  <Typography variant="h1">Print queue</Typography>
  <Button onclick={create}>New edition</Button>
</header>
<div class="scene-stack">
  {#if total}
    <ProgressIndicator
      label={completed + ' of ' + total + ' prints complete'}
      value={completed}
      max={total}
    />
    <div class="scene-row">
      {#if completed === total}<Alert tone="success" size="compact"
          >All editions complete</Alert
        >{:else}<Typography variant="muted">Simulated print runs</Typography
        >{/if}
      <Toggle appearance="secondary" size="compact" bind:pressed={pending}
        >Pending only</Toggle
      >
    </div>
  {/if}
  {#if visible.length}
    <Table variant="divided" size="compact" aria-label="Editions">
      <thead
        ><tr
          ><th scope="col">Edition</th><th scope="col" class="details">Paper</th
          ><th scope="col" class="details">Copies</th><th scope="col">Status</th
          ><th scope="col" aria-label="Actions"></th></tr
        ></thead
      >
      <tbody>
        {#each visible as job (job.id)}
          <tr>
            <th scope="row"
              ><div class="job">
                <Artwork print={job.print} width={144} decorative />
                <div>
                  #{job.id} · {job.print.name}
                  <div class="summary">{job.copies} × {job.paper}</div>
                  {#if job.notes}<Typography variant="muted"
                      >{job.notes}</Typography
                    >{/if}
                </div>
              </div></th
            >
            <td class="details">{job.paper}</td><td class="details"
              >{job.copies}</td
            >
            <td
              ><Status size="compact" tone={job.done ? 'success' : 'warning'}
                >{job.done ? 'Complete' : 'Pending'}</Status
              ></td
            >
            <td
              ><Menu align="end" size="compact">
                {#snippet trigger(props)}<Button
                    {...props}
                    appearance="ghost"
                    size="icon-compact"
                    aria-label={'Actions for edition ' + job.id}
                    ><DotsThreeIcon /></Button
                  >{/snippet}
                <MenuItem onclick={() => (job.done = !job.done)}
                  >{job.done ? 'Reopen' : 'Mark complete'}</MenuItem
                >
                <MenuSeparator />
                <MenuItem
                  tone="danger"
                  onclick={() =>
                    (jobs = jobs.filter((item) => item.id !== job.id))}
                  >Remove</MenuItem
                >
              </Menu></td
            >
          </tr>
        {/each}
      </tbody>
    </Table>
  {:else}
    <EmptyState title={total ? 'No pending editions' : 'Queue empty'}>
      {#snippet actions()}
        {#if total}<Button onclick={() => (pending = false)}
            >Show all editions</Button
          >
        {:else}<Button onclick={create}>Create an edition</Button>{/if}
      {/snippet}
    </EmptyState>
  {/if}
</div>

<style>
  .job {
    display: flex;
    align-items: center;
    gap: var(--mc-space-3);
    overflow-wrap: anywhere;
  }
  .job :global(canvas) {
    inline-size: var(--mc-size-control-large);
    border-radius: var(--mc-radius-1);
  }
  .summary {
    display: none;
  }
  tr th,
  tr td {
    vertical-align: middle;
  }
  @container (max-width:650px) {
    .details {
      display: none;
    }
    .summary {
      display: block;
      font-size: var(--mc-typography-caption-size);
      color: var(--mc-colour-text-secondary);
    }
  }
  @container (max-width:420px) {
    .job :global(canvas) {
      display: none;
    }
    tr th,
    tr td {
      padding-inline: var(--mc-space-1) !important;
      font-size: var(--mc-typography-label-size);
    }
  }
</style>
