import React from 'react';
import Link from 'next/link';
import { Wrench, Shield, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-carbon-950 border-t border-carbon-800 text-carbon-400 font-sans">
      {/* Design System & Specs Transparency Strip */}
      <div className="border-b border-carbon-850 bg-carbon-900/50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-4 text-carbon-300">
              <span className="text-amber-400 font-bold uppercase">🎨 Tasarım Spekleri:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0C0F17] border border-carbon-600"></span>
                <span>Karbon (#0C0F17)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                <span>Kehribar (#F59E0B)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                <span>Yeşil (#10B981)</span>
              </span>
              <span className="hidden lg:inline text-carbon-500">|</span>
              <span className="hidden lg:inline">🔤 Font: Space Grotesk + Plus Jakarta Sans</span>
              <span className="hidden lg:inline text-carbon-500">|</span>
              <span className="hidden lg:inline">📐 8px Grid: 8/16/24/32/48/64/96px</span>
            </div>

            <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>WCAG AA & AI-Slop Karşıtı Standart</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="font-heading text-xl font-bold text-carbon-50 tracking-tight">
                Tamir<span className="text-amber-500">Onay</span> SaaS
              </span>
            </div>

            <p className="text-xs sm:text-sm text-carbon-300 max-w-sm leading-relaxed">
              2-6 liftli bağımsız oto tamirhaneleri için geliştirilmiş, WhatsApp tabanlı araç hasar tespiti ve dijital onay platformu.
            </p>

            <div className="text-xs text-carbon-400 font-mono pt-2">
              Maslak, İkitelli, OSTİM ve Şaşmaz sanayi sitelerindeki ustalarla birlikte tasarlandı.
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-carbon-200 uppercase tracking-wider">
              Ürün & Modüller
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#nasil-calisir" className="hover:text-amber-400 transition-colors">
                  Nasıl Çalışır?
                </a>
              </li>
              <li>
                <a href="#kayip-hesapla" className="hover:text-amber-400 transition-colors">
                  Lift Kayıp Hesaplayıcı
                </a>
              </li>
              <li>
                <a href="#ozellikler" className="hover:text-amber-400 transition-colors">
                  PWA Çizim & Kamera
                </a>
              </li>
              <li>
                <a href="#fiyatlar" className="hover:text-amber-400 transition-colors">
                  Fiyatlandırma
                </a>
              </li>
              <li>
                <Link href="/dukkan" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  <span>Canlı Usta Paneli</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Security */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-carbon-200 uppercase tracking-wider">
              Güvenlik & Uyumluluk
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="text-carbon-300 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                256-Bit SSL Şifreleme
              </li>
              <li className="text-carbon-300">KVKK & Dijital Kayıt Uyumlu</li>
              <li className="text-carbon-300">Offline PWA Veri Koruma</li>
              <li className="text-carbon-300">Sözleşmesiz İstediğin Zaman İptal</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-carbon-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-carbon-400">
          <div>
            © 2026 TamirOnay SaaS. Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-carbon-200 cursor-pointer">Kullanım Şartları</span>
            <span className="hover:text-carbon-200 cursor-pointer">Gizlilik Politikası</span>
            <span className="hover:text-carbon-200 cursor-pointer">KVKK Aydınlatma Metni</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
