import type { ReactNode } from 'react';
import { classNames } from './class-names';

export type PageContainerProps = {
  children: ReactNode;
  /** Layout classes for the content inside the page width (grid, gaps). */
  className?: string;
};

/** Centres content at the page width with the page gutters. */
export function PageContainer({ children, className }: PageContainerProps) {
  return <div className={classNames('mx-auto max-w-page px-5 md:px-10', className)}>{children}</div>;
}
