import React from 'react';
import { XCircle, CheckCircle2, PhoneOff, Eye, Clock, ShieldCheck, FileSpreadsheet, Send } from 'lucide-react';

export default function IndustryContrast() {
  return (
    <section id="nasil-calisir" className="py-20 sm:py-28 bg-carbon-950 border-y border-carbon-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500 mb-2">
            Sektör Gerçeği & Çatışma
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            Sanayideki 2 Saatlik Telefon Çilesini <br className="hidden sm:block" />
            <span className="text-emerald-400">90 Saniyelik Dijital Onaya</span> Dönüştürün.
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base mt-3">
            Oto tamirinde parayı işçilik değil, kilitlenen liftler kaybettirir. Müşterinin kararsızlığı ustanın en büyük maliyetidir.
          </p>
        </div>

        {/* Asymmetric Contrast Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Eski Usul Sanayi Yolu (5 Cols / 42%) */}
          <div className="lg:col-span-5 bg-carbon-900 border border-red-950/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between border-b border-carbon-800 pb-4 mb-6">
                <div className="flex items-center gap-2 text-red-400 font-heading font-bold text-base">
                  <PhoneOff className="w-5 h-5" />
                  <span>Eski Usul Telefon Trafiği</span>
                </div>
                <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-red-950/60 text-red-400 border border-red-900/50">
                  Verimsiz & Stresli
                </span>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-red-950/80 border border-red-900/60 flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-carbon-100">Kilitlenen Liftler & Boşa Giden Saatler</h3>
                    <p className="text-xs text-carbon-400 mt-1 leading-relaxed">
                      Müşteri toplantıdadır veya telefonu açmaz. Araç liftten indirilemez, yeni gelen araç kapıda bekletilir.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-red-950/80 border border-red-900/60 flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-carbon-100">Gereksiz Şüphe ve Kararsızlık</h3>
                    <p className="text-xs text-carbon-400 mt-1 leading-relaxed">
                      Müşteri parçayı görmediği için "Acaba usta beni kandırıyor mu?" endişesine kapılır, tanıdıklarına sormak için onay geciktirir.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-red-950/80 border border-red-900/60 flex items-center justify-center text-red-400 shrink-0 mt-0.5">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-carbon-100">Kasa Başında Sözlü Onay İhtilafı</h3>
                    <p className="text-xs text-carbon-400 mt-1 leading-relaxed">
                      "Ben o parçanın değişmesini istememiştim" tartışmaları yüzünden dükkanda itibar ve kâr kaybı yaşanır.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-red-950/20 rounded-xl border border-red-900/40 text-red-300 text-xs font-mono">
              ❌ Günlük ortalama lift bekleme kaybı: <strong>1.5 - 3 Saat</strong>
            </div>
          </div>

          {/* Right Column: TamirOnay Çözümü (7 Cols / 58%) */}
          <div className="lg:col-span-7 bg-carbon-850 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-industrial relative overflow-hidden">
            {/* Subtle glow edge */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/[0.04] blur-3xl pointer-events-none rounded-full" />

            <div>
              <div className="flex items-center justify-between border-b border-carbon-700/80 pb-4 mb-6">
                <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-base">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>TamirOnay Dijital WhatsApp Akışı</span>
                </div>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/60">
                  Şeffaf & Hızlı
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Eye className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-carbon-50">15 Saniyede Fotoğraf & Çizim</h3>
                  <p className="text-xs text-carbon-300 leading-relaxed">
                    Usta teker arkasından parçayı çeker, parmağıyla aşınan yeri işaretler. Göz gören müşteri 90 saniyede güvenir.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Send className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-carbon-50">Şifresiz Magic-Link (0 Sürtünme)</h3>
                  <p className="text-xs text-carbon-300 leading-relaxed">
                    Müşteri uygulama indirmez, hesap açmaz. WhatsApp'taki bağlantıya dokunur ve tek tıkla yeşil butona basar.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-carbon-50">Tablete Anında Zil & Bildirim</h3>
                  <p className="text-xs text-carbon-300 leading-relaxed">
                    Onay verildiği an ustanın paneline onay rozeti ve zil sesi düşer. Parça siparişi vakit kaybetmeden verilir.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-carbon-50">Zaman Damgalı Dijital Delil</h3>
                  <p className="text-xs text-carbon-300 leading-relaxed">
                    Hangi parçanın kaç TL'ye hangi saniyede onaylandığı kayıt altındadır. Fatura tartışması tarihe karışır.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-950/30 rounded-xl border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center justify-between">
              <span>✅ TamirOnay ile ortalama onay süresi: <strong>90 Saniye</strong></span>
              <span className="text-amber-400 font-bold hidden sm:inline">%94 Hızlı Kabul</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
