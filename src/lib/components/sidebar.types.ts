import type { Snippet } from 'svelte';
import type {
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLButtonAttributes,
  HTMLLiAttributes,
} from 'svelte/elements';

import type { ContainerProps } from './internal/container.types.js';
import type { ButtonProps } from './button.types.js';

export type SidebarCollapsible = 'icon' | 'none' | 'offcanvas';
export type SidebarSide = 'end' | 'start';
export type SidebarState = 'collapsed' | 'expanded';
export type SidebarVariant = 'attached' | 'floating' | 'inset';

type NativeAsideAttributes = Omit<
  HTMLAttributes<HTMLElement>,
  'aria-label' | 'children' | 'class'
>;
type NativeListItemAttributes = Omit<HTMLLiAttributes, 'children' | 'class'>;
type NativeAnchorAttributes = Omit<
  HTMLAnchorAttributes,
  'aria-current' | 'children' | 'class' | 'href'
>;
type NativeButtonAttributes = Omit<
  HTMLButtonAttributes,
  'children' | 'class' | 'type'
>;

export type SidebarProviderProps = ContainerProps<HTMLDivElement> & {
  children: Snippet;
  mobileOpen?: boolean;
  open?: boolean;
};

export type SidebarProps = NativeAsideAttributes & {
  accent?: string;
  children: Snippet;
  class?: string;
  collapsible?: SidebarCollapsible;
  label: string;
  side?: SidebarSide;
  variant?: SidebarVariant;
};

export type SidebarRegionProps = ContainerProps;

export type SidebarContentProps = ContainerProps<HTMLDivElement>;

export type SidebarGroupProps = ContainerProps & {
  action?: Snippet;
  children: Snippet;
  label?: string;
};

export type SidebarMenuProps = ContainerProps<HTMLUListElement> & {
  children: Snippet;
};

type SidebarMenuItemBaseProps = NativeListItemAttributes & {
  class?: string;
};

export type SidebarMenuItemProps = SidebarMenuItemBaseProps &
  (
    | {
        action?: Snippet;
        children: Snippet;
        label?: never;
        leadingIcon?: never;
        open?: never;
        submenu?: never;
      }
    | {
        action?: never;
        children?: never;
        label: string;
        leadingIcon?: Snippet;
        open?: boolean;
        submenu: Snippet;
      }
  );

export type SidebarMenuLinkProps = NativeAnchorAttributes & {
  class?: string;
  current?: HTMLAnchorAttributes['aria-current'];
  href: string;
  label: string;
  leadingIcon?: Snippet;
};

export type SidebarMenuButtonProps = NativeButtonAttributes & {
  class?: string;
  label: string;
  leadingIcon?: Snippet;
  trailingIcon?: Snippet;
};

export type SidebarTriggerProps = Omit<
  ButtonProps,
  | 'appearance'
  | 'aria-label'
  | 'children'
  | 'href'
  | 'leadingIcon'
  | 'loading'
  | 'size'
  | 'trailingIcon'
  | 'type'
> & {
  class?: string;
};

export type SidebarInsetProps = ContainerProps<HTMLDivElement> & {
  children: Snippet;
};
