import type { ReactNode } from 'react';

export interface PageLayoutProps {
  intro: ReactNode;
  inputs: ReactNode;
  result: ReactNode;
  details: ReactNode;
  notes: ReactNode;
  footer: ReactNode;
}
