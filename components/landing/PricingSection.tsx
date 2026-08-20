import React from 'react';
import { Check, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function PricingSection() {
  const tiers = [
    {
      name: 'Butik Servis',
      lifts: '1 - 2 Liftli Atölyeler İçin',
      price: '490',
      description: 'Küçük ve butik tamirhaneler için temel fotoğraflı onay paketi.',
      popular: false,
      features: [
        'Ayda 60 Araca Kadar Hasar Kaydı',
        'Fotoğraf Çekimi & Parmakla Çizim',
        'Tek Tık WhatsApp Gönderimi',
        'Offline PWA Usta Paneli',
        '1 Usta Cihaz Girişi',
        'Temel Raporlama',
      ],
      ctaText: '15 Gün Ücretsiz Başla',
    },
    {
      name: 'Tamirhane Pro',
      lifts: '2 - 6 Liftli Yoğun Servisler İçin',
      price: '890',
      description: 'Sanayideki bağımsız tamirhanelerin en çok tercih ettiği tam kapsamlı paket.',
      popular: true,
      features: [
        'SINIRSIZ Araç & Parça Onayı',
        'Sınırsız Usta / Telefon Erişimi',
        'Dükkan Tableti İçin Canlı Zil Sesi',
        'Fotoğraf Üzerine Detaylı Çizim & Not',
        'Geçmiş Plaka Arama & Dijital Arşiv',
        'Özel Servis Logosu Görünümü',
        '7/24 Öncelikli WhatsApp Destek',
      ],
      ctaText: 'Pro Paketi Ücretsiz Dene',
    },
    {
      name: 'Özel Servis & Zincir',
      lifts: '6+ Lift & Çok Şubeli Servisler',
      price: '1.490',
      description: 'Geniş kadrolu servisler, Bosch Car Service ve kurumsal oto merkezleri için.',
      popular: false,
      features: [
        'Sınırsız Şube & Lift Tanımlama',
        'Merkezi Yönetici & Usta Yetkilendirme',
        'Muhasebe & Excel Veri Aktarımı',
        'Özel Domain & Marka Arayüzü',
        'API & Özel Entegrasyon Desteği',
        'Birebir Dükkan Kurulum Eğitimi',
      ],
      ctaText: 'Kurumsal İletişime Geç',
    },
  ];

  return (
    <section id="fiyatlar" className="py-20 sm:py-28 bg-carbon-950 border-y border-carbon-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase">
            Şeffaf Paketler
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            Dükkanınızın Boyutuna Göre <br />
            <span className="text-amber-500">Gizli Maliyetsiz Fiyatlandırma.</span>
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base max-w-xl mx-auto">
            Açılış ücreti yok, SMS kotası masrafı yok. 15 gün boyunca tüm özellikleri ücretsiz test edin.
          </p>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
                tier.popular
                  ? 'bg-carbon-850 border-2 border-amber-500 shadow-[0_0_35px_rgba(245,158,11,0.15)] lg:-translate-y-2'
                  : 'bg-carbon-900 border border-carbon-700/80 hover:border-carbon-600'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-carbon-950 text-[11px] font-bold font-mono uppercase px-3 py-1 rounded-full shadow-md">
                  En Çok Tercih Edilen
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-carbon-50 font-heading">
                    {tier.name}
                  </h3>
                  <div className="text-xs font-mono text-carbon-400 mt-1">
                    {tier.lifts}
                  </div>
                  <p className="text-xs text-carbon-300 mt-3 leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-carbon-800 flex items-baseline gap-1.5 font-mono">
                  <span className="text-3xl sm:text-4xl font-extrabold text-carbon-50">
                    {tier.price} TL
                  </span>
                  <span className="text-xs text-carbon-400">/ ay</span>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-2">
                  <div className="text-[11px] font-mono text-carbon-400 uppercase tracking-wider">
                    Paket İçeriği:
                  </div>
                  {tier.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-carbon-200">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-carbon-800/80 space-y-3">
                <Link
                  href="/dukkan/yeni-kayit"
                  className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${
                    tier.popular
                      ? 'bg-amber-500 hover:bg-amber-400 text-carbon-950 shadow-[0_4px_14px_0_rgba(245,158,11,0.35)]'
                      : 'bg-carbon-800 hover:bg-carbon-750 text-carbon-100 border border-carbon-700'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="text-[11px] text-center text-carbon-400 font-mono">
                  ✓ Kredi kartı gerekmez • İptal serbest
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
