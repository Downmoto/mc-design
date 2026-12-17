# MemoryCore design library

MemoryCore maintains `@memorycore/design` for memorycore.dev, DitherTool and
AethelTool. The [README](README.md) covers setup, usage and distribution.

## Repository layout

- `src/lib` contains the Svelte 5 library. Export public components, helpers and types through `src/lib/index.ts`. Keep package entry points in sync with `package.json`.
- `src/routes` contains the static SvelteKit workbench. Use the library directly in previews and App scenes. Keep product layouts, route data and demo state outside the package.
- For a new component, add its route under `src/routes/components`, register it in `src/routes/_components/catalogue.ts` and connect its preview in `src/routes/+page.svelte`. Include examples, states, accessibility guidance and API details.
- Keep changes focused. Preserve unrelated edits and clarify material changes to scope, architecture or public APIs.

## Design and implementation

- Edit `tokens/tokens.json`, run `npm run tokens:generate` and commit the generated CSS, TypeScript and [token reference](docs/tokens.md) together. Use lowercase kebab-case names in the form `category-role-variant`, with any scope after the category.
- Use semantic tokens for component styles. Introduce a component token only when a shared role is insufficient. Put shared rules in `src/lib/styles.css` and component-specific styles in the Svelte file.
- Use tonal surfaces for depth. Reserve outlines and boundaries for focus, accessibility and forced colours. Keep dimensions stable across hover, selection, loading and error states.
- Support dark, light and system settings. Default to dark and follow system changes when selected. Verify both themes independently.
- Interactive colours default to neutral. Use the existing accent helpers for hex overrides and inheritance from the nearest `Accent`. Preserve valid low-contrast colours and warn in the console. Keep product colours available as foundation tokens.
- Prefer native controls and established keyboard behaviour. Keep labels visible and clickable, with hover feedback on the control. Give icon-only actions accessible names and tooltips. Use regular Phosphor icons by default and filled icons for active states.

## Accessibility and verification

- Target WCAG 2.2 AA. Maintain 4.5:1 contrast for normal text and 3:1 for large text, meaningful graphics, controls and focus indicators. Pair colour with a supporting cue and provide a visible 2 px focus outline.
- Keep pointer targets at least 24 × 24 CSS px and prefer 44 × 44 for touch. Check 200% text scaling, 320 CSS px reflow and forced colours. Under reduced motion, remove movement and non-essential loops and limit fades to 100 ms.
- Cover relevant states, accessible names, keyboard interaction and focus restoration in `test/` with Vitest, Testing Library and axe-core. Treat accessibility and primary workflow failures as release blockers.
- Run `npm run check` for token consistency, formatting, type checks, tests, packaging and the static build. Run `npm run test:visual` separately for UI changes. Review screenshot differences before updating baselines.

## Writing and Git

- Use Canadian spelling and sentence case. Refer to the organisation as MemoryCore. Omit terminal punctuation from headings, navigation, buttons, labels, status text and brief callouts.
- Avoid em dashes and corrective contrasts.
- Use Conventional Commits with `fix:`, `feat:`, `build:`, `chore:`, `ci:`, `docs:`, `style:`, `refactor:`, `perf:`, `test:`.
- Prefix branches by intent, such as `feat/add-selection-combinators`, `refactor/` or `docs/`.
