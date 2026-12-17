<script lang="ts">
  import { tick } from 'svelte';
  import { Tabs } from '#lib/index.js';
  import { originals } from './landscape.js';
  import Studio from './Studio.svelte';
  import Gallery from './Gallery.svelte';
  import Edition from './Edition.svelte';
  import Queue from './Queue.svelte';
  import type { Job } from './jobs.js';

  const tabs = [
    { label: 'Studio', value: 'studio' },
    { label: 'Gallery', value: 'gallery' },
    { label: 'Edition', value: 'edition' },
    { label: 'Queue', value: 'queue' },
  ];
  let scene = $state('studio');
  let prints = $state(originals.map((print) => ({ ...print })));
  let selected = $state(0);
  let jobs = $state<Job[]>(
    originals.map((print, index) => ({
      id: 103 - index,
      print: { ...print },
      copies: [12, 6, 8][index],
      paper: ['Matte', 'Satin', 'Cotton'][index],
      notes: '',
      done: index === 2,
    })),
  );
  let nextId = 104;
  let app: HTMLDivElement;

  async function show(value: string) {
    scene = value;
    await tick();
    app
      .querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
      ?.focus();
  }
</script>

<svelte:head><title>App · MemoryCore component library</title></svelte:head>
<div class="scenes" bind:this={app}>
  <Tabs label="App scenes" {tabs} size="compact" bind:value={scene}>
    {#snippet children(active)}
      <div hidden={active !== 'studio'}>
        <Studio bind:prints bind:selected />
      </div>
      <div hidden={active !== 'gallery'}>
        <Gallery
          active={active === 'gallery'}
          {prints}
          choose={(index, destination) => {
            selected = index;
            show(destination);
          }}
        />
      </div>
      <div hidden={active !== 'edition'}>
        <Edition
          active={active === 'edition'}
          {prints}
          bind:selected
          submit={(draft) => {
            jobs.unshift({ ...draft, id: nextId++, done: false });
            show('queue');
          }}
        />
      </div>
      <div hidden={active !== 'queue'}>
        <Queue bind:jobs create={() => show('edition')} />
      </div>
    {/snippet}
  </Tabs>
</div>

<style>
  .scenes {
    max-inline-size: var(--mc-size-container-maximum);
    margin-inline: auto;
    container-type: inline-size;
  }
  .scenes :global(.mc-tabs) {
    gap: var(--mc-space-5);
  }
  .scenes :global(.scene-heading),
  .scenes :global(.scene-row) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--mc-space-2);
  }
  .scenes :global(.scene-heading) {
    margin-block-end: var(--mc-space-5);
  }
  .scenes :global(.scene-heading h1.mc-typography[data-variant='h1']) {
    font-size: var(--mc-typography-page-title-size);
  }
  .scenes :global(.scene-stack) {
    display: grid;
    min-inline-size: 0;
    gap: var(--mc-space-4);
    align-content: start;
  }
  @container (max-width:700px) {
    .scenes :global(.scene-heading h1.mc-typography[data-variant='h1']) {
      font-size: var(--mc-typography-section-title-size);
    }
  }
</style>
