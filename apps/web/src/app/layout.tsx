import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Plugin Web - Professional Audio Plugin Builder',
  description:
    'Create, test, and share professional audio plugins with our visual node-based editor. No coding required.',
  keywords: [
    'audio plugin',
    'music production',
    'synthesizer',
    'effects',
    'VST',
    'Web Audio',
    'DAW',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
