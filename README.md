# MemoryCore design

`@memorycore/design` is MemoryCore's shared Svelte design library. It provides
design tokens, theme utilities, and accessible interface components for
memorycore.dev and other MemoryCore products.

![MemoryCore components in dark mode, with a landscape preview between colour swatches, adjustment sliders, export controls and a print queue](docs/assets/components.jpg)

## Distribution

MemoryCore distributes the private package through
[GitHub tags](https://github.com/Downmoto/mc-design/tags).
Use a release tag to pin a version in an application.

## Requirements

- Node.js 22.17 or newer
- npm 11 or newer
- Svelte 5.57.1 or newer within Svelte 5

## Development

Install dependencies and verify the library with npm.

```sh
npm ci
npm run check
```

The check covers generated tokens, formatting, Svelte and TypeScript diagnostics,
unit tests, packaging and the production build.

| Command                   | Purpose                         |
| ------------------------- | ------------------------------- |
| `npm run dev`             | Start the component workbench   |
| `npm run build`           | Build the static workbench      |
| `npm run package`         | Build the distributable package |
| `npm run tokens:generate` | Regenerate token outputs        |
| `npm test`                | Run the test suite              |

### Workbench

Run `npm run dev` and open `/design/library/` on the local server. Browse
the catalogue or use the App page to try Studio, Gallery, Edition and Queue
with shared theme and accent controls.

SvelteKit prerenders the workbench into `build/` for deployment at
`/design/library/`. The library builds separately from `src/lib` into `dist/`.

### Visual regression tests

Install Chromium with `npx playwright install chromium`, then run
`npm run test:visual`. The suite starts a local workbench and checks neutral
and accented previews in both themes, system colour changes and a 320 px mobile
layout. Run this separately from `npm run check`.

Screenshots in `visual/` are platform-specific. The initial baselines use
Chromium on macOS. Review differences before updating intentional changes
with `npm run test:visual -- --update-snapshots`.

## Usage

Import the shared styles once and select the components your view needs.

```svelte
<script lang="ts">
  import '@memorycore/design/styles.css';
  import { Button, TextInput } from '@memorycore/design';

  let email = $state('');
</script>

<TextInput
  label="Email address"
  description="Used for account notices"
  type="email"
  bind:value={email}
/>

<Button>Save changes</Button>
```

`styles.css` includes tokens, [licensed fonts](FONT-LICENSES.md), and shared component styles.
Token-only integrations can import `@memorycore/design/tokens.css` instead.

### Themes

Dark is the default theme. The theme helpers accept `dark`, `light` and `system`.

```ts
import { initialiseTheme, setTheme } from '@memorycore/design';

initialiseTheme();
setTheme('system');
```

The helpers apply `data-mc-theme` to the document root and persist the selected
setting.

### Surfaces and accents

Five [surface levels](docs/tokens.md#surface-colours) distinguish backgrounds,
groups, fields and overlays in both themes. Keyboard focus uses a high-contrast
outline. Forced colours retain system boundaries.

Interactive colours default to neutral. `Accent` supplies a hex colour through
Svelte context without adding a wrapper element. The nearest provider wins.
A component can override the inherited colour for an individual action.

```svelte
<script lang="ts">
  import { Accent, Button } from '@memorycore/design';
</script>

<Accent accent="#6366f1">
  <Button>Save changes</Button>
  <Button accent="#0d9488">Publish</Button>
</Accent>
```

Use `#RGB`, `#RGBA`, `#RRGGBB` or `#RRGGBBAA`. Invalid values fall back to
the inherited accent or the neutral default. The library preserves the supplied
colour and picks a contrasting label for filled controls. The browser console
reports low contrast against the component's solid surface and shows the
contrast of the label on the fill. Transparent accents are composited before
checking contrast. Check gradients and images separately.

`Logo` follows the active theme automatically. Use `appearance="default"` or
`appearance="inverse"` for artwork on a fixed surface.

To migrate, replace `Consumer` with `Accent` and each `consumer` prop with
`accent` and a hex value. The registry, `ConsumerId`, `data-mc-product` mappings
and `--mc-product-primary` override have been removed. Existing product colours
remain available as foundation values. CSS integrations can set
`--mc-colour-interactive` and `--mc-colour-on-interactive` together.

### Scrollbars

Use `Scrollbar` to apply the shared scrollbar treatment to every nested scroll
container. The nested elements continue to own their sizing and overflow:

```svelte
<script lang="ts">
  import { Scrollbar } from '@memorycore/design';
</script>

<Scrollbar>
  <main class="application-shell">
    <aside class="scrollable-navigation">...</aside>
    <section class="scrollable-content">...</section>
  </main>
</Scrollbar>
```

## Components

- Actions and navigation: Button, Toggle, ActionGroup, Tabs, Menu, Disclosure,
  and Toolbar
- Forms: TextInput, TextArea, NumericInput, Select, Checkbox, RadioGroup,
  Switch, and Slider
- Feedback: Alert, Toast, Status, ProgressIndicator, Tooltip, Dialog, and
  EmptyState
- Content and layout: Typography, Logo, Badge, Panel, Card, List, Table and Sidebar
- Configuration: Accent and Scrollbar

For responsive navigation, compose `Sidebar` and `SidebarInset` inside
`SidebarProvider`. Use `SidebarTrigger` to toggle the desktop sidebar or open
the mobile dialog. The application owns route selection and persistence.
See the [Sidebar example](https://github.com/Downmoto/mc-design/blob/main/src/routes/components/sidebar/+page.svelte).

## Tokens

The canonical token source is [`tokens/tokens.json`](https://github.com/Downmoto/mc-design/blob/main/tokens/tokens.json).
Generated CSS, TypeScript, and documentation are committed to the repository.
See the [token reference](./docs/tokens.md) for the complete generated list.
