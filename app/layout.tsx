import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Accrue Flow ? Digital Private Bank',
  description: 'A timeless platform for modern wealth. Discreet. Authoritative. Trusted.',
  metadataBase: new URL('https://agentic-92ed5efe.vercel.app'),
  openGraph: {
    title: 'Accrue Flow ? Digital Private Bank',
    description: 'A timeless platform for modern wealth. Discreet. Authoritative. Trusted.',
    type: 'website',
    url: 'https://agentic-92ed5efe.vercel.app'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Accrue Flow ? Digital Private Bank',
    description: 'A timeless platform for modern wealth.'
  },
  themeColor: '#0b1220'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="grain">
      <body className={`${inter.className} antialiased min-h-dvh bg-base-950`}>{children}</body>
    </html>
  );
}
