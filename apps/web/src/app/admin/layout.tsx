import { AdminSurfaceShell } from '@tactile/admin/shell';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Staff Portal',
  robots: {
    index: false,
    follow: false,
  },
};

export interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return <AdminSurfaceShell>{children}</AdminSurfaceShell>;
}
