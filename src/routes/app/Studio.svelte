<script lang="ts">
  import ArrowsOutSimpleIcon from 'phosphor-svelte/lib/ArrowsOutSimpleIcon';
  import ArrowCounterClockwiseIcon from 'phosphor-svelte/lib/ArrowCounterClockwiseIcon';
  import DownloadSimpleIcon from 'phosphor-svelte/lib/DownloadSimpleIcon';
  import ShuffleIcon from 'phosphor-svelte/lib/ShuffleIcon';
  import SlidersHorizontalIcon from 'phosphor-svelte/lib/SlidersHorizontalIcon';
  import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
  import {
    Badge,
    Button,
    Card,
    Checkbox,
    Dialog,
    Panel,
    PanelContent,
    PanelHeader,
    RadioGroup,
    Select,
    Slider,
    Switch,
    TextInput,
    Toast,
    Toolbar,
    Typography,
  } from '#lib/index.js';
  import Artwork from './Artwork.svelte';
  import { type Print, originals, palettes, inks, paint } from './landscape.js';

  let {
    prints = $bindable(),
    selected = $bindable(),
  }: { prints: Print[]; selected: number } = $props();
  const current = $derived(prints[selected]);
  let preview = $state(false);
  let exporting = $state(false);
  let filename = $state('');
  let resolution = $state('1200');
  let busy = $state(false);
  let error = $state('');
  let notice = $state('');

  function startExport() {
    filename = current.name;
    error = '';
    notice = '';
    exporting = true;
  }

  async function download() {
    if (busy || !filename.trim()) return;
    busy = true;
    error = '';
    try {
      const canvas = document.createElement('canvas');
      canvas.width = Number(resolution);
      canvas.height = (canvas.width * 2) / 3;
      paint(canvas, current);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png'),
      );
      if (!blob) throw new Error('PNG encoding failed');
      const link = document.createElement('a');
      link.download = filename.trim().replace(/\.png$/i, '') + '.png';
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      exporting = false;
      notice = `Download started for ${link.download}`;
    } catch {
      error = 'Could not create the PNG. Try a smaller size.';
    } finally {
      busy = false;
    }
  }
</script>

{#snippet downloadIcon()}<DownloadSimpleIcon />{/snippet}

<div class="studio">
  <header class="scene-heading">
    <Typography variant="h1">Print studio</Typography>
    <Button leadingIcon={downloadIcon} onclick={startExport}>Export</Button>
  </header>
  <div class="workspace">
    <div class="stage">
      <Card aria-label="Print preview">
        <div class="art-bar">
          <Typography variant="h2">{current.name}</Typography>
          <Toolbar aria-label="Print tools">
            <Button
              size="icon-compact"
              appearance="ghost"
              aria-label="Shuffle landscape"
              title="Shuffle landscape"
              onclick={() => current.seed++}><ShuffleIcon /></Button
            >
            <Button
              size="icon-compact"
              appearance="ghost"
              aria-label="Enlarge preview"
              title="Enlarge preview"
              onclick={() => (preview = true)}><ArrowsOutSimpleIcon /></Button
            >
          </Toolbar>
        </div>
        <Artwork print={current} />
      </Card>
      <div class="collection" role="group" aria-label="Choose a print">
        {#each prints as print, index (print.name)}
          <button
            type="button"
            class="study"
            aria-pressed={selected === index}
            onclick={() => (selected = index)}
          >
            <Artwork {print} width={240} decorative />
            <span>{print.name}</span>
            {#if selected === index}<CheckIcon aria-hidden="true" />{/if}
          </button>
        {/each}
      </div>
    </div>
    <Panel aria-label="Print adjustments" class="inspector">
      <PanelHeader>
        <div class="panel-title">
          <SlidersHorizontalIcon aria-hidden="true" />Adjustments
        </div>
        <Button
          appearance="ghost"
          size="icon-compact"
          title="Reset this print"
          aria-label="Reset this print"
          onclick={() => (prints[selected] = { ...originals[selected] })}
          ><ArrowCounterClockwiseIcon /></Button
        >
      </PanelHeader>
      <PanelContent>
        <div class="settings">
          <div class="palette">
            <Select label="Palette" bind:value={current.palette}>
              {#each Object.keys(palettes) as name}<option value={name}
                  >{name}</option
                >{/each}
            </Select>
            <div class="inks" aria-hidden="true">
              {#each inks(current.palette) as colour}<span
                  style:background-color={colour}
                ></span>{/each}
            </div>
          </div>
          <Slider
            label="Mountain height"
            bind:value={current.height}
            showValue
            suffix="%"
          />
          <Slider
            label="Sun size"
            bind:value={current.sun}
            showValue
            suffix="%"
          />
          <Slider
            label="Film grain"
            bind:value={current.grain}
            showValue
            suffix="%"
          />
          <Switch label="Lake reflection" bind:checked={current.reflection} />
          <Checkbox label="Birds" bind:checked={current.birds} />
        </div>
      </PanelContent>
    </Panel>
  </div>
</div>

<Dialog title={current.name} size="large" bind:open={preview}>
  {#if preview}<Artwork print={current} />{/if}
</Dialog>

<Dialog
  title="Export print"
  size="small"
  bind:open={exporting}
  dismissible={!busy}
>
  <form
    id="export-print"
    onsubmit={(event) => {
      event.preventDefault();
      download();
    }}
  >
    <div class="format">
      <Typography variant="small">{current.name}</Typography><Badge>PNG</Badge>
    </div>
    <TextInput
      label="File name"
      bind:value={filename}
      maxlength={80}
      required
      error={!filename.trim() ? 'Enter a file name' : ''}
    />
    <RadioGroup
      label="Image size"
      bind:value={resolution}
      options={[
        { label: '1200 × 800 px', value: '1200' },
        { label: '2400 × 1600 px', value: '2400' },
      ]}
    />
    {#if error}<p role="alert">{error}</p>{/if}
  </form>
  {#snippet footer()}
    <Button
      appearance="ghost"
      disabled={busy}
      onclick={() => (exporting = false)}>Cancel</Button
    >
    <Button
      type="submit"
      form="export-print"
      loading={busy}
      disabled={!filename.trim()}>Download</Button
    >
  {/snippet}
</Dialog>

{#if notice}
  <div class="notification">
    <Toast tone="success" onclose={() => (notice = '')}>{notice}</Toast>
  </div>
{/if}

<style>
  .studio {
    container-type: inline-size;
    max-inline-size: var(--mc-size-container-maximum);
    margin-inline: auto;
  }
  .scene-heading,
  .art-bar,
  .panel-title,
  .format {
    display: flex;
    align-items: center;
    gap: var(--mc-space-2);
  }
  .scene-heading,
  .art-bar,
  .format {
    justify-content: space-between;
  }
  .workspace,
  .stage,
  .settings,
  form {
    display: grid;
    gap: var(--mc-space-4);
    align-content: start;
    min-inline-size: 0;
  }
  .workspace {
    grid-template-columns: minmax(0, 1fr) var(
        --mc-size-sidebar-properties-minimum
      );
    align-items: start;
  }
  .workspace :global(.inspector) {
    block-size: auto;
  }
  .art-bar {
    padding: var(--mc-space-2) var(--mc-space-3) var(--mc-space-2)
      var(--mc-space-4);
  }
  .art-bar :global(h2.mc-typography[data-variant='h2']) {
    font-size: var(--mc-typography-section-title-size);
  }
  .panel-title :global(svg) {
    inline-size: var(--mc-size-icon-standard);
    block-size: var(--mc-size-icon-standard);
  }
  .palette {
    display: grid;
    gap: var(--mc-space-3);
  }
  .inks {
    display: flex;
    block-size: var(--mc-size-icon-primary);
    overflow: hidden;
    border-radius: var(--mc-radius-1);
  }
  .inks span {
    flex: 1;
  }
  .collection {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--mc-space-3);
  }
  .study {
    display: flex;
    align-items: center;
    gap: var(--mc-space-2);
    padding: var(--mc-space-2);
    background: var(--mc-colour-surface-low);
    color: var(--mc-colour-text-secondary);
    border: 0;
    border-radius: var(--mc-radius-2);
    font-family: var(--mc-typography-label-family);
    font-size: var(--mc-typography-label-size);
    font-weight: var(--mc-typography-label-weight);
    cursor: pointer;
  }
  .study:hover {
    background: var(--mc-colour-surface);
  }
  .study[aria-pressed='true'] {
    background: var(--mc-colour-surface-high);
    color: var(--mc-colour-text-primary);
  }
  .study :global(canvas) {
    inline-size: var(--mc-size-control-large);
    border-radius: var(--mc-radius-1);
  }
  .study :global(svg) {
    flex: none;
    margin-inline-start: auto;
  }
  .notification {
    position: fixed;
    inset-block-end: var(--mc-space-4);
    inset-inline-end: var(--mc-space-4);
    max-inline-size: calc(100% - var(--mc-space-6));
    z-index: var(--mc-layer-toast);
  }
  @container (max-width: 860px) {
    .study {
      position: relative;
      flex-direction: column;
      justify-content: start;
    }
    .study :global(canvas) {
      inline-size: 100%;
    }
    .study :global(svg) {
      position: absolute;
      inset-block-start: var(--mc-space-3);
      inset-inline-end: var(--mc-space-3);
      background: var(--mc-colour-background);
      border-radius: 50%;
      padding: var(--mc-space-1);
      inline-size: var(--mc-size-icon-primary);
      block-size: var(--mc-size-icon-primary);
    }
  }
  @container (max-width: 700px) {
    .workspace {
      grid-template-columns: minmax(0, 1fr);
    }
    .collection {
      gap: var(--mc-space-1);
    }
    .study {
      padding: var(--mc-space-1);
      font-size: var(--mc-typography-caption-size);
    }
    .study :global(svg) {
      inset-block-start: var(--mc-space-2);
      inset-inline-end: var(--mc-space-2);
    }
  }
</style>
