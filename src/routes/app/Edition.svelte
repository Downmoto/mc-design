<script lang="ts">
  import {
    Button,
    Card,
    CardContent,
    CardHero,
    Disclosure,
    List,
    ListItem,
    NumericInput,
    Select,
    TextArea,
    Typography,
  } from '#lib/index.js';
  import type { Job } from './jobs.js';
  import type { Print } from './landscape.js';
  import Artwork from './Artwork.svelte';

  let {
    active,
    prints,
    selected = $bindable(),
    submit,
  }: {
    active: boolean;
    prints: Print[];
    selected: number;
    submit: (draft: Omit<Job, 'id' | 'done'>) => void;
  } = $props();
  const stocks = [
    { name: 'Matte', cost: 8 },
    { name: 'Satin', cost: 10 },
    { name: 'Cotton', cost: 14 },
  ];
  let paper = $state('Matte');
  let copies = $state<number | undefined>(10);
  let notes = $state('');
  const price = $derived(stocks.find((stock) => stock.name === paper)!.cost);
  const valid = $derived(
    copies !== undefined &&
      Number.isInteger(copies) &&
      copies >= 1 &&
      copies <= 100,
  );
  function enqueue(event: SubmitEvent) {
    event.preventDefault();
    if (!valid || copies === undefined) return;
    submit({
      print: { ...prints[selected] },
      copies,
      paper,
      notes: notes.trim(),
    });
    notes = '';
  }
</script>

<header class="scene-heading">
  <Typography variant="h1">New edition</Typography>
</header>
<div class="edition">
  <Card>
    <CardHero
      >{#if active}<Artwork
          print={prints[selected]}
          width={900}
        />{/if}</CardHero
    >
    <CardContent>
      <List size="compact" variant="divided">
        <ListItem
          >Paper per print{#snippet trailing()}${price}{/snippet}</ListItem
        >
        <ListItem
          >Estimated total{#snippet trailing()}<strong aria-live="polite"
              >{valid
                ? '$' + price * (copies ?? 0) + ' CAD'
                : 'Unavailable'}</strong
            >{/snippet}</ListItem
        >
      </List>
    </CardContent>
  </Card>
  <form class="scene-stack" onsubmit={enqueue}>
    <Select
      label="Artwork"
      value={String(selected)}
      onchange={(event) =>
        (selected = Number((event.currentTarget as HTMLSelectElement).value))}
    >
      {#each prints as print, index}<option value={String(index)}
          >{print.name}</option
        >{/each}
    </Select>
    <Select label="Paper" bind:value={paper}>
      {#each stocks as stock}<option value={stock.name}>{stock.name}</option
        >{/each}
    </Select>
    <NumericInput
      label="Copies"
      required
      min={1}
      max={100}
      step={1}
      bind:value={copies}
      error={valid ? '' : 'Enter a whole number from 1 to 100'}
    />
    <TextArea
      label="Print notes"
      placeholder="Add trimming or packing instructions"
      rows={3}
      maxlength={240}
      bind:value={notes}
    />
    <Disclosure summary="Print specifications"
      ><Typography variant="small"
        >Each landscape measures 45 × 30 cm. The estimate covers paper only.
        This demo keeps print runs in the browser until you leave the page.</Typography
      ></Disclosure
    >
    <Button type="submit" disabled={!valid}>Add to queue</Button>
  </form>
</div>

<style>
  .edition {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    gap: var(--mc-space-5);
    align-items: start;
  }
  @container (max-width:650px) {
    .edition {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
