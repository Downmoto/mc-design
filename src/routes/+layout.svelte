<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import {
    Button,
    Accent,
    Scrollbar,
    Select,
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuLink,
    SidebarProvider,
    SidebarTrigger,
    initialiseTheme,
    setTheme,
    themes,
    type Theme,
  } from '#lib/index.js';
  import AccentField from './_components/AccentField.svelte';
  import { isHexColour } from '#lib/accent-context.svelte.js';
  import { onMount } from 'svelte';
  import type { LayoutProps } from './$types';
  import { catalogue } from './_components/catalogue.js';
  import '#lib/styles.css';
  import './app.css';

  const accentStorageKey = 'mc-workbench-accent';
  const sidebarCategoriesStorageKey = 'mc-workbench-sidebar-categories';
  const categories = [...new Set(catalogue.map((entry) => entry.category))];
  type CatalogueCategory = (typeof categories)[number];
  const initialCategory = catalogue.find(
    (entry) => page.route.id === entry.route,
  )?.category;
  const resolveCatalogueRoute = resolve as (
    route: (typeof catalogue)[number]['route'],
  ) => string;

  let { children }: LayoutProps = $props();
  let theme = $state<Theme>('dark');
  let accent = $state<string>('');
  let openCategories = $state(
    Object.fromEntries(
      categories.map((category) => [category, category === initialCategory]),
    ) as Record<CatalogueCategory, boolean>,
  );
  let sidebarCategoriesReady = $state(false);

  let main: HTMLElement;

  afterNavigate(({ from, to, type }) => {
    if (
      type === 'popstate' ||
      !from ||
      !to ||
      to.url.hash ||
      from.url.pathname === to.url.pathname
    )
      return;
    // The inset owns the workbench scroll position independently of the window.
    main.parentElement?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  });

  onMount(() => {
    theme = initialiseTheme();
    accent = readAccent();

    const storedCategories = readOpenCategories();
    if (storedCategories) {
      for (const category of categories) {
        openCategories[category] = storedCategories.has(category);
      }
    }
    sidebarCategoriesReady = true;
  });

  $effect(() => {
    if (!sidebarCategoriesReady) return;
    storeOpenCategories(
      categories.filter((category) => openCategories[category]),
    );
  });

  function readAccent(): string {
    try {
      const stored = localStorage.getItem(accentStorageKey);
      return stored && isHexColour(stored) ? stored : '';
    } catch {
      return '';
    }
  }

  function storeAccent(value: string): void {
    try {
      if (value) {
        localStorage.setItem(accentStorageKey, value);
      } else {
        localStorage.removeItem(accentStorageKey);
      }
    } catch {
      // Applying the accent still works when storage is unavailable.
    }
  }

  function readOpenCategories(): Set<CatalogueCategory> | null {
    try {
      const stored = localStorage.getItem(sidebarCategoriesStorageKey);
      if (!stored) return null;

      const values: unknown = JSON.parse(stored);
      if (!Array.isArray(values)) return null;
      return new Set(
        values.filter((value): value is CatalogueCategory =>
          categories.includes(value as CatalogueCategory),
        ),
      );
    } catch {
      return null;
    }
  }

  function storeOpenCategories(values: CatalogueCategory[]): void {
    try {
      localStorage.setItem(sidebarCategoriesStorageKey, JSON.stringify(values));
    } catch {
      // Navigation state still persists between pages when storage is unavailable.
    }
  }

  function selectTheme(event: Event): void {
    theme = (event.currentTarget as HTMLSelectElement).value as Theme;
    setTheme(theme);
  }

  function componentHref(route: (typeof catalogue)[number]['route']): string {
    return `${resolveCatalogueRoute(route)}/`;
  }
</script>

{#snippet componentNavigation()}
  <SidebarHeader>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuLink
          current={page.route.id === '/' ? 'page' : undefined}
          href={resolve('/')}
          label="Overview"
        />
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuLink
          current={page.route.id === '/app' ? 'page' : undefined}
          href={`${resolve('/app')}/`}
          label="App"
        />
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarHeader>

  <SidebarContent>
    <SidebarMenu>
      {#each categories as category}
        <SidebarMenuItem label={category} bind:open={openCategories[category]}>
          {#snippet submenu()}
            <SidebarMenu>
              {#each catalogue.filter((entry) => entry.category === category) as entry}
                <SidebarMenuItem>
                  <SidebarMenuLink
                    current={page.route.id === entry.route ? 'page' : undefined}
                    href={componentHref(entry.route)}
                    label={entry.name}
                  />
                </SidebarMenuItem>
              {/each}
            </SidebarMenu>
          {/snippet}
        </SidebarMenuItem>
      {/each}
    </SidebarMenu>
  </SidebarContent>
{/snippet}

<a class="skip-link" href="#main-content">Skip to content</a>

<Scrollbar>
  <SidebarProvider class="workbench-provider">
    <header class="site-header">
      <div class="site-navigation">
        <Button appearance="link" class="site-title" href={resolve('/')}>
          <span class="site-title__brand">MemoryCore</span>
          <span class="site-title__context">Component library</span>
        </Button>
      </div>

      <div class="global-controls" aria-label="Preview settings">
        <Select
          class="global-control"
          label="Theme"
          size="compact"
          value={theme}
          onchange={selectTheme}
        >
          {#each themes as option}
            <option value={option} selected={theme === option}>
              {option[0].toUpperCase() + option.slice(1)}
            </option>
          {/each}
        </Select>

        <AccentField compact bind:value={accent} onchange={storeAccent} />
      </div>
    </header>

    <div class="workbench-shell">
      <SidebarTrigger class="workbench-sidebar-trigger" />

      <Sidebar
        class="workbench-sidebar"
        label="Component navigation"
        collapsible="offcanvas"
      >
        {@render componentNavigation()}
      </Sidebar>

      <SidebarInset class="workbench-content">
        <main bind:this={main} id="main-content" tabindex="-1">
          <Accent {accent}>{@render children()}</Accent>
        </main>
      </SidebarInset>
    </div>
  </SidebarProvider>
</Scrollbar>
