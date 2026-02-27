import type { Metadata } from 'next';
import './globals.css';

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
  ],
  openGraph: {
    title: 'GrahmOS — Allendale AR/VR Platform',
    description:
      'Next-generation augmented and virtual reality platform powered by GrahmOS.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-dark-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
