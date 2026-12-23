import '@fontsource-variable/inter';
import './demo.css';
import { MotionProvider } from '@tactile/ui';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './public.css';

export const metadata: Metadata = {
  title: {
    default: 'Tactile Software & Solutions Pvt. Ltd.',
    template: '%s · Tactile Software & Solutions Pvt. Ltd.',
  },
  description:
    'Tactile helps organisations across India choose, license, deploy and maintain software and IT infrastructure.',
};

export interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
