import React from 'react';
import Link from 'next/link';
import { Wrench, ArrowRight, Shield, CheckCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-carbon-900/90 backdrop-blur-md border-b border-carbon-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:border-amber-500/60 transition-colors">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-heading text-lg font-bold text-carbon-50 tracking-tight">
              Tamir<span className="text-amber-500">Onay</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-carbon-800 border border-carbon-700 text-carbon-300 font-semibold ml-1">
                SaaS
              </span>
            </div>
            <p className="text-[11px] text-carbon-400 font-medium hidden sm:block">
              Fotoğraflı Araç Hasar & Onay Sistemi
            </p>
          </div>
        </Link>

        {/* Live Status Badge */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-carbon-800/80 border border-carbon-700 text-xs text-carbon-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>840+ Sanayi Tamirhanesinde Aktif</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-carbon-300">
          <a href="#nasil-calisir" className="hover:text-carbon-50 transition-colors">
            Nasıl Çalışır?
          </a>
          <a href="#kayip-hesapla" className="hover:text-carbon-50 transition-colors">
            Lift Kayıp Hesapla
          </a>
          <a href="#ozellikler" className="hover:text-carbon-50 transition-colors">
            Özellikler
          </a>
          <a href="#fiyatlar" className="hover:text-carbon-50 transition-colors">
            Fiyatlar
          </a>
          <a href="#sss" className="hover:text-carbon-50 transition-colors">
            SSS
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/dukkan"
            className="px-3.5 py-2 text-xs font-semibold text-carbon-200 hover:text-white bg-carbon-800/60 hover:bg-carbon-800 border border-carbon-700 rounded-lg transition-all"
          >
            Usta Girişi
          </Link>
          <Link
            href="/dukkan/yeni-kayit"
            className="px-4 py-2 text-xs font-bold text-carbon-950 bg-amber-500 hover:bg-amber-400 rounded-lg flex items-center gap-1.5 transition-all shadow-[0_4px_14px_0_rgba(245,158,11,0.39)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.23)] active:scale-[0.98]"
          >
            <span>Hemen Başla</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
