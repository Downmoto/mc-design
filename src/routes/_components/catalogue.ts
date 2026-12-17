import { resolve } from '$app/paths';
import type { PageRouteId } from '$app/types';

type ComponentRoute = Extract<PageRouteId, `/components/${string}`>;

interface CatalogueEntry {
  description: string;
  name: string;
  route: ComponentRoute;
}

export const catalogue = {
  Configuration: [
    {
      description: 'Provides an accent colour to nested library components',
      name: 'Accent',
      route: '/components/accent',
    },
    {
      description: 'Applies shared scrollbar styling to nested content',
      name: 'Scrollbar',
      route: '/components/scrollbar',
    },
  ],
  Actions: [
    {
      description: 'Provides labelled, linked, and icon-only controls',
      name: 'Button',
      route: '/components/button',
    },
    {
      description: 'Arranges related actions as spaced or joined controls',
      name: 'Action group',
      route: '/components/action-group',
    },
    {
      description: 'Turns an independent action state on or off',
      name: 'Toggle',
      route: '/components/toggle',
    },
  ],
  Structure: [
    {
      description:
        'Provides named semantic patterns for common text structures',
      name: 'Typography',
      route: '/components/typography',
    },
    {
      description: 'Renders approved MemoryCore marks and wordmarks',
      name: 'Logo',
      route: '/components/logo',
    },
    {
      description: 'Groups related content into a flexible contained surface',
      name: 'Card',
      route: '/components/card',
    },
    {
      description: 'Groups frequently used controls with efficient navigation',
      name: 'Toolbar',
      route: '/components/toolbar',
    },
    {
      description:
        'Fills a workspace region with persistent and scrolling areas',
      name: 'Panel',
      route: '/components/panel',
    },
    {
      description: 'Presents related content as semantic structured rows',
      name: 'List',
      route: '/components/list',
    },
    {
      description: 'Compares structured values across labelled columns',
      name: 'Table',
      route: '/components/table',
    },
    {
      description:
        'Explains an empty region and provides an optional next step',
      name: 'Empty state',
      route: '/components/empty-state',
    },
    {
      description:
        'Provides responsive application navigation and shell layout',
      name: 'Sidebar',
      route: '/components/sidebar',
    },
  ],
  Inputs: [
    {
      description: 'Collects a single line of text with clear field feedback',
      name: 'Text input',
      route: '/components/text-input',
    },
    {
      description: 'Collects multiple lines of text with clear field feedback',
      name: 'Text area',
      route: '/components/text-area',
    },
    {
      description: 'Collects constrained numeric values with native controls',
      name: 'Numeric input',
      route: '/components/numeric-input',
    },
    {
      description: 'Chooses one value from a known set of options',
      name: 'Select',
      route: '/components/select',
    },
    {
      description: 'Toggles an independent option on or off',
      name: 'Checkbox',
      route: '/components/checkbox',
    },
    {
      description: 'Chooses one option from a visible set',
      name: 'Radio group',
      route: '/components/radio-group',
    },
    {
      description: 'Toggles a setting with an immediate effect',
      name: 'Switch',
      route: '/components/switch',
    },
    {
      description: 'Chooses a numeric value from a continuous range',
      name: 'Slider',
      route: '/components/slider',
    },
  ],
  Navigation: [
    {
      description: 'Switches between related sections in the same context',
      name: 'Tabs',
      route: '/components/tabs',
    },
    {
      description:
        'Presents actions and links from buttons or contextual targets',
      name: 'Menu',
      route: '/components/menu',
    },
    {
      description: 'Reveals supporting content or navigation on request',
      name: 'Disclosure',
      route: '/components/disclosure',
    },
  ],
  Feedback: [
    {
      description: 'Provides concise supporting text for a control',
      name: 'Tooltip',
      route: '/components/tooltip',
    },
    {
      description: 'Labels concise metadata, categories, and attributes',
      name: 'Badge',
      route: '/components/badge',
    },
    {
      description: 'Presents persistent contextual information',
      name: 'Alert',
      route: '/components/alert',
    },
    {
      description:
        'Announces temporary background results without moving focus',
      name: 'Toast',
      route: '/components/toast',
    },
    {
      description: 'Announces concise background updates without moving focus',
      name: 'Status',
      route: '/components/status',
    },
    {
      description: 'Communicates the completion of an ongoing process',
      name: 'Progress indicator',
      route: '/components/progress-indicator',
    },
    {
      description: 'Focuses attention within a modal layer',
      name: 'Dialog',
      route: '/components/dialog',
    },
  ],
} satisfies Record<string, CatalogueEntry[]>;

export type CatalogueCategory = keyof typeof catalogue;
export const categories = Object.keys(catalogue) as CatalogueCategory[];

// These generated routes have no parameters, so they share one call signature.
const resolveComponent = resolve as (route: ComponentRoute) => string;

export function componentHref(route: ComponentRoute): string {
  return `${resolveComponent(route)}/`;
}
