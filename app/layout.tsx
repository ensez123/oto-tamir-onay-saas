import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Oto Tamir Onay SaaS | Fotoğraflı Araç Hasar Onay Sistemi',
  description: '15 saniyede araç hasar fotoğrafı çekin, işaretleyin ve WhatsApp ile müşteriden 1-tık onay alın.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
