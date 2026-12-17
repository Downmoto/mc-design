<script lang="ts">
  import PlusIcon from 'phosphor-svelte/lib/PlusIcon';

  import {
    Card,
    CardContent,
    CardHero,
    Button,
    Accent,
    Typography,
  } from '#lib/index.js';
  import AccentField from '../../_components/AccentField.svelte';
  import ComponentHeader from '../../_components/ComponentHeader.svelte';

  let accent = $state('#6366f1');
</script>

<svelte:head>
  <title>Accent · MemoryCore component library</title>
</svelte:head>

<ComponentHeader
  category="Configuration"
  title="Accent"
  description="Provides a hex accent to every nested library component without adding a wrapper element"
/>

<section
  class="workbench-section"
  id="playground"
  aria-labelledby="playground-title"
>
  <div class="section-heading">
    <Typography id="playground-title" variant="h2">Playground</Typography>
  </div>

  <Card class="playground" orientation="horizontal">
    <CardHero class="playground__preview">
      <Accent {accent}>
        <div class="preview-actions">
          <Button appearance="link" href="#main-content">
            About MemoryCore
          </Button>
          <Button>Save changes</Button>
          <Button size="icon" aria-label="Add item" title="Add item">
            <PlusIcon />
          </Button>
        </div>
      </Accent>
    </CardHero>

    <CardContent class="playground__controls">
      <form class="control-panel" onsubmit={(event) => event.preventDefault()}>
        <AccentField bind:value={accent} />
      </form>
    </CardContent>
  </Card>
</section>

<section
  class="workbench-section"
  id="guidance"
  aria-labelledby="guidance-title"
>
  <div class="section-heading">
    <Typography id="guidance-title" variant="h2">Guidance</Typography>
  </div>

  <div class="prose-grid">
    <div>
      <Typography variant="h3">Usage</Typography>
      <Typography variant="list">
        <li>Wrap a product region once when its components share an accent</li>
        <li>Use a component accent prop for a local override</li>
        <li>Nest providers when an interface contains multiple accents</li>
        <li>Omit both APIs for the neutral default</li>
      </Typography>
    </div>
    <div>
      <Typography variant="h3">Behaviour</Typography>
      <Typography variant="list">
        <li>
          Warns in the console when text contrast falls below 4.5:1 and keeps
          the supplied colour
        </li>
        <li>Renders its children without an additional element</li>
        <li>Provides the accent through Svelte context</li>
        <li>Allows the nearest provider to replace an outer provider</li>
        <li>Allows a component prop to replace the inherited accent</li>
      </Typography>
    </div>
  </div>
</section>

<section
  class="workbench-section"
  id="reference"
  aria-labelledby="reference-title"
>
  <div class="section-heading">
    <Typography id="reference-title" variant="h2">Reference</Typography>
  </div>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable table needs keyboard focus) -->
  <div
    class="table-scroll"
    role="region"
    aria-label="Accent API table"
    tabindex="0"
  >
    <table>
      <thead>
        <tr>
          <th scope="col">Property</th>
          <th scope="col">Type</th>
          <th scope="col">Default</th>
          <th scope="col">Purpose</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"
            ><Typography variant="inline-code">accent</Typography></th
          >
          <td><Typography variant="inline-code">string</Typography></td>
          <td>Required</td>
          <td>Sets the inherited accent</td>
        </tr>
        <tr>
          <th scope="row"
            ><Typography variant="inline-code">children</Typography></th
          >
          <td><Typography variant="inline-code">Snippet</Typography></td>
          <td>Required</td>
          <td>Provides the nested component tree</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<style>
  .preview-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    max-inline-size: 100%;
    gap: var(--mc-space-2);
  }
</style>
