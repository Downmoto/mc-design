import type { ContainerProps } from './internal/container.types.js';

export type CardOrientation = 'horizontal' | 'vertical';

export type CardProps = ContainerProps & {
  accent?: string;
  orientation?: CardOrientation;
};

export type CardContentProps = ContainerProps<HTMLDivElement>;
export type CardFooterProps = ContainerProps;
export type CardHeaderProps = ContainerProps;
export type CardHeroProps = ContainerProps<HTMLDivElement>;
