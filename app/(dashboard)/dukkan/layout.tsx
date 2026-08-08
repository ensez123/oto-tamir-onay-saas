import React from 'react';
import Link from 'next/link';
import RealtimeNotification from '@/components/customer/RealtimeNotification';
import { Wrench, PlusCircle, List, Settings } from 'lucide-react';

export default function DukkanLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Realtime Supabase Notification Listener */}
      <RealtimeNotification />

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <Link href="/dukkan" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-600/30">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white leading-tight">Usta Paneli PWA</div>
            <div className="text-[10px] text-slate-400">Özcan Oto Tamir Servisi</div>
          </div>
        </Link>

        <Link
          href="/dukkan/yeni-kayit"
          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          Yeni Hasar Çek
        </Link>
      </header>

      {/* Main Body */}
      <main className="max-w-2xl mx-auto p-4">{children}</main>

      {/* Bottom PWA Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 py-2 px-6">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <Link
            href="/dukkan"
            className="flex flex-col items-center gap-1 text-slate-300 hover:text-blue-400 text-[11px] font-medium transition-colors"
          >
            <List className="w-5 h-5" />
            <span>Kayıtlar</span>
          </Link>

          <Link
            href="/dukkan/yeni-kayit"
            className="flex flex-col items-center gap-1 text-blue-500 font-semibold text-[11px] transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/40 -mt-5 border-2 border-slate-900">
              <PlusCircle className="w-6 h-6" />
            </div>
            <span>Fotoğraf Çek</span>
          </Link>

          <Link
            href="/dukkan"
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-200 text-[11px] font-medium transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span>Dükkan</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
