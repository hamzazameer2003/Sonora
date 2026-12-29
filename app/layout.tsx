import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'sonora — find your frequency',
  description: 'A more beautiful way to discover and experience music.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
