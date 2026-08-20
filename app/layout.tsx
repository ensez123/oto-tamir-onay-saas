import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TamirOnay | 15 Saniyede Fotoğraflı Hasar Tespiti & WhatsApp Onay Sistemi',
  description: 'Bağımsız oto tamirhaneleri için WhatsApp entegrasyonlu araç hasar & parça onay platformu. Telefon trafiğine son verin, 90 saniyede dijital onay alın.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#0C0F17',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`dark ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-carbon-900 text-carbon-100 font-sans antialiased min-h-screen selection:bg-amber-500 selection:text-carbon-950">
        {children}
      </body>
    </html>
  );
}
