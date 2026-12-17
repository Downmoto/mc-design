<script lang="ts">
  import HeartIcon from 'phosphor-svelte/lib/HeartIcon';
  import {
    ActionGroup,
    Button,
    Card,
    CardContent,
    CardHero,
    CardFooter,
    EmptyState,
    Toggle,
    Tooltip,
    Typography,
  } from '#lib/index.js';
  import Artwork from './Artwork.svelte';
  import { originals, type Print } from './landscape.js';
  let {
    active,
    prints,
    choose,
  }: {
    active: boolean;
    prints: Print[];
    choose: (index: number, destination: 'studio' | 'edition') => void;
  } = $props();
  let favourites = $state(originals.map(() => false));
  let onlySaved = $state(false);
</script>

<header class="scene-heading">
  <Typography variant="h1">Print gallery</Typography>
  <Toggle size="compact" appearance="secondary" bind:pressed={onlySaved}
    >Favourites</Toggle
  >
</header>
{#if onlySaved && !favourites.some(Boolean)}
  <EmptyState title="No favourites yet">
    Use the heart on a print to save it here
    {#snippet actions()}<Button onclick={() => (onlySaved = false)}
        >Show all prints</Button
      >{/snippet}
  </EmptyState>
{:else}
  <div class="gallery">
    {#each prints as print, index (print.name)}
      {#if !onlySaved || favourites[index]}
        <Card aria-label={print.name}>
          <CardHero
            >{#if active}<Artwork {print} width={720} />{/if}</CardHero
          >
          <CardContent>
            <div class="scene-row">
              <div>
                <Typography variant="h3">{print.name}</Typography>
                <Typography variant="muted"
                  >{print.palette} · {print.reflection
                    ? 'Lake'
                    : 'Forest'}</Typography
                >
              </div>
              <Tooltip
                content={favourites[index]
                  ? 'Remove from favourites'
                  : 'Add to favourites'}
              >
                {#snippet trigger(props)}
                  <Toggle
                    {...props}
                    appearance="secondary"
                    size="icon-compact"
                    aria-label={'Favourite ' + print.name}
                    bind:pressed={favourites[index]}
                    ><HeartIcon
                      weight={favourites[index] ? 'fill' : 'regular'}
                    /></Toggle
                  >
                {/snippet}
              </Tooltip>
            </div>
          </CardContent>
          <CardFooter>
            <ActionGroup joined aria-label={'Actions for ' + print.name}>
              <Button
                appearance="secondary"
                size="compact"
                onclick={() => choose(index, 'studio')}>Edit</Button
              >
              <Button
                appearance="secondary"
                size="compact"
                onclick={() => choose(index, 'edition')}>New edition</Button
              >
            </ActionGroup>
          </CardFooter>
        </Card>
      {/if}
    {/each}
  </div>
{/if}

<style>
  .gallery {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--mc-space-4);
  }
  @container (max-width:760px) {
    .gallery {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @container (max-width:510px) {
    .gallery {
      grid-template-columns: 1fr;
    }
  }
</style>
