import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'RemixRight - Your Culinary Sampling Platform',
  description: 'Cook up hit remixes with perfectly cleared samples. Discover, license, and manage music samples for remix artists.',
  keywords: ['remix', 'music', 'samples', 'licensing', 'base', 'miniapp'],
  openGraph: {
    title: 'RemixRight - Your Culinary Sampling Platform',
    description: 'Cook up hit remixes with perfectly cleared samples',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
