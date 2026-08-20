import React from 'react';
import { Camera, Send, BellRing, Smartphone, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function WorkflowSteps() {
  const steps = [
    {
      number: '01',
      title: '15 Saniyede Fotoğraf Çek & Parmakla İşaretle',
      tag: 'Usta Tarafı (PWA)',
      description:
        'Telefonunuzdan lifteki aracın aşınmış fren balatasını veya sızdıran amortisörünü çekin. Parmağınızla ekrana kırmızı bir halka çizin, parça ve işçilik fiyatını yazıp kaydedin.',
      icon: Camera,
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      stat: 'Sadece 15 Saniye Sürer',
    },
    {
      number: '02',
      title: 'Tek Tık WhatsApp Gönderimi (0 Sürtünme)',
      tag: 'Müşteri Tarafı (Web)',
      description:
        'Oluşan özel WhatsApp bağlantısını müşterinize tek tıkla iletin. Müşteriniz uygulama indirmeden, şifre girmeden telefonundan fotoğraflı hasar raporunu şeffafça incelesin.',
      icon: Send,
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      stat: 'Uygulama İndirme Gerekmez',
    },
    {
      number: '03',
      title: 'Tablete Anında Zil Sesi & Parça Tedariği',
      tag: 'Dükkan Bildirimi (Realtime)',
      description:
        'Müşteriniz "Onaylıyorum" butonuna dokunduğu an dükkan tabletinize bildirim sesi ve yeşil onay rozeti düşer. Parçayı hemen sipariş eder, lifti hemen boşaltırsınız.',
      icon: BellRing,
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      stat: '90 Saniyede Kesin Onay',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-carbon-950 border-b border-carbon-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500 mb-2">
            Zahmetsiz Operasyon
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            3 Adımda Yağlı Elle Çekimden <br className="hidden sm:block" />
            <span className="text-amber-500">Kasalara Giren Net Kazanca.</span>
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base mt-3">
            Karmaşık ERP menüleri yok. Sanayideki ustanın hızına ve alışkanlıklarına göre tasarlandı.
          </p>
        </div>

        {/* 3 Step Asymmetric Horizontal Progression */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-carbon-900 border border-carbon-700/80 hover:border-amber-500/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-all group shadow-industrial"
              >
                <div className="space-y-4">
                  {/* Top Bar with Step Number and Badge */}
                  <div className="flex items-center justify-between border-b border-carbon-800 pb-4">
                    <span className="font-mono text-3xl sm:text-4xl font-extrabold text-amber-500/80 group-hover:text-amber-400 transition-colors">
                      {step.number}
                    </span>
                    <span
                      className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border ${step.badgeColor}`}
                    >
                      {step.tag}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-carbon-800 border border-carbon-700 flex items-center justify-center text-carbon-200 group-hover:text-amber-400 group-hover:border-amber-500/40 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-carbon-50 font-heading leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-carbon-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-carbon-800/80 flex items-center justify-between text-xs font-mono text-carbon-400">
                  <span>{step.stat}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Bar */}
        <div className="mt-12 bg-carbon-850 border border-carbon-700 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-industrial">
          <div>
            <h4 className="text-base sm:text-lg font-bold text-carbon-50 font-heading">
              Dükkanınızda hemen denemek ister misiniz?
            </h4>
            <p className="text-xs sm:text-sm text-carbon-400 mt-1">
              Kayıt formunu doldurmanıza gerek yok. Doğrudan canlı usta ekranından ilk aracınızı oluşturun.
            </p>
          </div>

          <Link
            href="/dukkan/yeni-kayit"
            className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-carbon-950 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap shadow-[0_4px_14px_0_rgba(245,158,11,0.3)] transition-all active:scale-95 shrink-0"
          >
            <span>İlk Hasar Fotoğrafını Çek</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
