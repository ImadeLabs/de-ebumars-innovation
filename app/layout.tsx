import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'De-Ebumars Innovation Ltd | Symbol of Engineering',
  description: 'Electrical engineering, solar power, smart home automation, CCTV and practical technical training in Abuja, Nigeria.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
