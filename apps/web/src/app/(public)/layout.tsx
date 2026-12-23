import '@fontsource-variable/manrope';
import type { ReactNode } from 'react';
import { PublicSurfaceShell } from '@/shell';

export interface PublicGroupLayoutProps {
  children: ReactNode;
}

export default function PublicGroupLayout({ children }: PublicGroupLayoutProps) {
  return <PublicSurfaceShell>{children}</PublicSurfaceShell>;
}
