import React from 'react';
import { WifiOff, PenTool, MessageSquareShare, UserCheck, Archive, Zap, ShieldCheck } from 'lucide-react';

export default function FeaturesGrid() {
  return (
    <section id="ozellikler" className="py-20 sm:py-28 bg-carbon-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500 mb-2">
            Sanayi Şartlarına Özel Mimari
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            Masa Başı Yazılımları Değil, <br />
            <span className="text-amber-500">Yağlı Ellerle Kullanılacak</span> Araçlar.
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base mt-3">
            Gereksiz menüler ve yüzlerce buton yok. Sadece tamirhanenizin hızını ve cirosunu artıran çekirdek özellikler.
          </p>
        </div>

        {/* Bento Grid Asymmetry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Wide Bento (8 Cols) - Offline First */}
          <div className="lg:col-span-8 bg-carbon-850 border border-carbon-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-industrial relative overflow-hidden">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
                <WifiOff className="w-3.5 h-3.5" />
                <span>Offline-First PWA Teknolojisi</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-carbon-50 font-heading">
                Bodrum Katta veya İnternetin Çekmediği Çukurda Bile Kesintisiz Çalışır
              </h3>

              <p className="text-xs sm:text-sm text-carbon-300 leading-relaxed">
                Sanayi sitelerinin alt katlarında veya kalın duvarlı atölyelerde internet kopsa bile fotoğraflarınız kaybolmaz. Çektiğiniz tüm kayıtlar cihaz hafızasında güvenle saklanır, internete bağlandığınız ilk saniyede buluta aktarılır.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-carbon-750 text-xs font-mono text-carbon-300">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <span>Yerel Depolama</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <span>Otomatik Eşitleme</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <span>Sıfır Veri Kaybı</span>
              </div>
            </div>
          </div>

          {/* Card 2: Tall Bento (4 Cols) - Drawing Engine */}
          <div className="lg:col-span-4 bg-carbon-850 border border-carbon-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-industrial">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <PenTool className="w-5 h-5" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-carbon-50 font-heading">
                Parmakla Kırmızı Halka & Ok Çizim Motoru
              </h3>

              <p className="text-xs sm:text-sm text-carbon-300 leading-relaxed">
                Fotoğrafı çektikten sonra parmağınızla ekrana dokunun. Çatlak körüğü, sızdıran keçeyi veya bitmiş diski kırmızı halkayla işaretleyin. Müşteri nereye bakacağını anında anlasın.
              </p>
            </div>

            <div className="p-3 bg-carbon-900 rounded-lg border border-carbon-750 text-[11px] font-mono text-amber-400">
              ⚡ 1 Dokunuşla Hızlı Çizim & Geri Alma
            </div>
          </div>

          {/* Card 3: 4 Cols - WhatsApp Direct */}
          <div className="lg:col-span-4 bg-carbon-850 border border-carbon-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4 shadow-industrial">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <MessageSquareShare className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-carbon-50 font-heading">
                Tek Tık WhatsApp Deep-Link
              </h3>
              <p className="text-xs text-carbon-300 mt-2 leading-relaxed">
                Ekstra pahalı SMS paketleri veya onay kodu masrafları yok. Doğrudan WhatsApp bağlantısıyla müşterinize hazır şablon mesajı iletirsiniz.
              </p>
            </div>

            <div className="text-[11px] font-mono text-emerald-400 pt-2 border-t border-carbon-750">
              ✓ Ekstra WhatsApp API Masrafı: 0 TL
            </div>
          </div>

          {/* Card 4: 4 Cols - Zero Friction */}
          <div className="lg:col-span-4 bg-carbon-850 border border-carbon-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4 shadow-industrial">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <UserCheck className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-carbon-50 font-heading">
                Müşteri İçin Sıfır Sürtünme
              </h3>
              <p className="text-xs text-carbon-300 mt-2 leading-relaxed">
                Müşterinizden şifre, kullanıcı adı veya uygulama yüklemesi istenmez. Bağlantıya tıklar ve tüm mobil tarayıcılarda kristal netliğinde onaylar.
              </p>
            </div>

            <div className="text-[11px] font-mono text-amber-400 pt-2 border-t border-carbon-750">
              ✓ %94 Ortalama Kabul Oranı
            </div>
          </div>

          {/* Card 5: 4 Cols - Digital Archive */}
          <div className="lg:col-span-4 bg-carbon-850 border border-carbon-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4 shadow-industrial">
            <div className="w-10 h-10 rounded-xl bg-carbon-750 border border-carbon-700 flex items-center justify-center text-carbon-200">
              <Archive className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-carbon-50 font-heading">
                Saat Mühürlü Dijital Arşiv
              </h3>
              <p className="text-xs text-carbon-300 mt-2 leading-relaxed">
                Aylar sonra bile "Ben bu parçayı ne kadara yaptırmıştım?" diyen müşterinin plakasını yazarak fotoğraflı onay kaydını 2 saniyede çıkarın.
              </p>
            </div>

            <div className="text-[11px] font-mono text-carbon-300 pt-2 border-t border-carbon-750">
              ✓ Sınırsız Güvenli Bulut Kaydı
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
