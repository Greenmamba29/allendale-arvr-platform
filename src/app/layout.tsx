import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f1117',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  title: 'GrahmOS — Allendale AR/VR Platform',
  description:
    'Next-generation augmented and virtual reality platform powered by GrahmOS. Rust-based M2M communication, dual-modality architecture, and enterprise-grade immersive experiences.',
  keywords: [
    'GrahmOS',
    'AR',
    'VR',
    'augmented reality',
    'virtual reality',
    'Allendale',
    'Rust',
    'M2M',
    'machine to machine',
    'dual modality',
    'immersive',
    'spatial computing',
    'enterprise',
  ],
  openGraph: {
    title: 'GrahmOS — Allendale AR/VR Platform',
    description:
      'Next-generation augmented and virtual reality platform powered by GrahmOS. Dual-modality AR/VR with Rust-based M2M communication.',
    type: 'website',
    siteName: 'GrahmOS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrahmOS — Allendale AR/VR Platform',
    description:
      'Next-generation AR/VR platform powered by GrahmOS. Rust-based M2M architecture for enterprise spatial computing.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen min-h-dvh bg-dark-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
