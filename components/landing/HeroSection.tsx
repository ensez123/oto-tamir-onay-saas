import React from 'react';
import Link from 'next/link';
import { Camera, ArrowRight, ShieldCheck, CheckCircle, Zap, Clock, TrendingUp } from 'lucide-react';
import HeroInteractivePreview from './HeroInteractivePreview';

export default function HeroSection() {
  return (
    <section className="relative pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden bg-industrial-grid">
      {/* Ambient background glow accent (Industrial Amber subtle glow, NO purple/blue) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/[0.04] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Asymmetric Column (7 cols / ~58%) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Target Audience Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wide">
              <Zap className="w-3.5 h-3.5" />
              <span>2-6 Liftli Bağımsız Oto Tamirhaneleri & Özel Servisler İçin</span>
            </div>

            {/* Main Punchy H1 Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-carbon-50 leading-[1.1] font-heading tracking-tight">
              Telefonda İkna Etmeyi Bırakın. <br />
              <span className="text-amber-500">Fotoğrafı Gösterin,</span> <br />
              90 Saniyede Onay Alın.
            </h1>

            {/* Clear Value Description */}
            <p className="text-carbon-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Müşteriniz telefonu açmadığı veya fiyatı duyunca şüphelendiği için liftte asılı kalan arabalara son verin. 
              <strong className="text-carbon-100 font-semibold"> 15 saniyede arızalı parçanın fotoğrafını çekin</strong>, üzerine kırmızı ok çizin ve WhatsApp’tan gönderin. Müşteri görsün, tek tıkla onaylasın.
            </p>

            {/* Dual Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/dukkan/yeni-kayit"
                className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-carbon-950 font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_10px_25px_-5px_rgba(245,158,11,0.35)] transition-all active:scale-95 text-sm sm:text-base"
              >
                <Camera className="w-5 h-5" />
                <span>15 Gün Ücretsiz Dene (Hemen Çek)</span>
              </Link>

              <Link
                href="/dukkan"
                className="px-6 py-4 bg-carbon-800 hover:bg-carbon-750 text-carbon-100 border border-carbon-700 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all text-sm sm:text-base hover:border-carbon-600"
              >
                <span>Usta Panelini İncele</span>
                <ArrowRight className="w-4 h-4 text-carbon-400" />
              </Link>
            </div>

            {/* Trust Micro Indicators */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-carbon-400 pt-1 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Kredi kartı gerekmez
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Uygulama indirme yok
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                2 dakikada WhatsApp hazır
              </span>
            </div>

            {/* Metrics Strip */}
            <div className="pt-6 border-t border-carbon-800 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-carbon-50">90 sn</div>
                <div className="text-[11px] sm:text-xs text-carbon-400 mt-0.5">Ort. Onay Süresi</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-emerald-400">%94</div>
                <div className="text-[11px] sm:text-xs text-carbon-400 mt-0.5">İlk Gönderimde Kabul</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-heading font-bold text-amber-400">0 TL</div>
                <div className="text-[11px] sm:text-xs text-carbon-400 mt-0.5">Ek SMS / API Maliyeti</div>
              </div>
            </div>
          </div>

          {/* Right Asymmetric Column (5 cols / ~42%) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <HeroInteractivePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
