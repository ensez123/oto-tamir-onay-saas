import React from 'react';
import Link from 'next/link';
import RealtimeNotification from '@/components/customer/RealtimeNotification';
import { Wrench, PlusCircle, List, Settings } from 'lucide-react';

export default function DukkanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-carbon-950 text-carbon-100 pb-24 font-sans">
      {/* Realtime Supabase Notification Listener */}
      <RealtimeNotification />

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-carbon-900/90 backdrop-blur-md border-b border-carbon-800 px-4 py-3 flex items-center justify-between">
        <Link href="/dukkan" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-carbon-50 leading-tight font-heading">
              Tamir<span className="text-amber-500">Onay</span> Usta Paneli
            </div>
            <div className="text-[11px] text-carbon-400">Özcan Oto Tamir Servisi</div>
          </div>
        </Link>

        <Link
          href="/dukkan/yeni-kayit"
          className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-carbon-950 text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-[0_4px_14px_0_rgba(245,158,11,0.3)] transition-all active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          Yeni Hasar Çek
        </Link>
      </header>

      {/* Main Body */}
      <main className="max-w-2xl mx-auto p-4">{children}</main>

      {/* Bottom PWA Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-carbon-900/95 backdrop-blur-lg border-t border-carbon-800 py-2.5 px-6">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <Link
            href="/dukkan"
            className="flex flex-col items-center gap-1 text-carbon-300 hover:text-amber-400 text-[11px] font-medium transition-colors"
          >
            <List className="w-5 h-5" />
            <span>Kayıtlar</span>
          </Link>

          <Link
            href="/dukkan/yeni-kayit"
            className="flex flex-col items-center gap-1 text-amber-400 font-semibold text-[11px] transition-colors"
          >
            <div className="w-11 h-11 rounded-full bg-amber-500 text-carbon-950 flex items-center justify-center shadow-[0_4px_20px_rgba(245,158,11,0.4)] -mt-6 border-2 border-carbon-900">
              <PlusCircle className="w-6 h-6" />
            </div>
            <span>Fotoğraf Çek</span>
          </Link>

          <Link
            href="/dukkan"
            className="flex flex-col items-center gap-1 text-carbon-400 hover:text-carbon-200 text-[11px] font-medium transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span>Dükkan</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
