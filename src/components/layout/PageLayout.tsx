import React from 'react';
import { WorkspaceShell } from '@/design/SiteShell';

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function PageLayout({ children, title }: PageLayoutProps) {
  return <WorkspaceShell title={title}>{children}</WorkspaceShell>;
}
