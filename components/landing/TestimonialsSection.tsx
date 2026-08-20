import React from 'react';
import { Quote, Wrench, MapPin, Star } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Özcan Usta',
      title: 'Özcan Otomotiv (4 Lift)',
      location: 'Maslak Atatürk Oto Sanayi, İstanbul',
      text: 'Günde en az 8-10 arabada müşteriden ek parça onayı bekliyorduk. Telefonda 15 dakika anlatırken ‘Usta ne gerek var?’ diyen adam, WhatsApp’ta yarılmış fren hortumunun fotoğrafını görünce 1 dakikada ‘Onaylıyorum’a basıyor. Liftlerimiz artık hiç yatmıyor.',
      stat: 'Lift devir hızımız 2 katına çıktı',
    },
    {
      name: 'Murat Kara',
      title: 'Kara Fren & Alt Takım',
      location: 'İkitelli Güngören Sanayi, İstanbul',
      text: 'Müşterinin kasa başında ‘Ben bu parçanın değişmesine tamam dememiştim’ tartışması tamamen bitti. Hangi dakikada hangi parçaya onay verdiği telefonunda da bizde de kayıtlı. Şeffaflık gelince müşteri güveni ve ciromuz tavan yaptı.',
      stat: 'Kasa başı ihtilafları %100 bitti',
    },
    {
      name: 'Kenan Usta',
      title: 'Lider Japon & Kore Özel Servis',
      location: 'Şaşmaz Oto Sanayi Sitesi, Ankara',
      text: 'En büyük avantajı müşteriden hiçbir şey yüklemesini istememesi. WhatsApp’tan linke dokunuyor, büyük fotoğrafta kırmızı okla çizdiğimiz yeri görüyor. Tablete onay sesi geldiğinde parçacıya anında sipariş geçiyoruz.',
      stat: 'Ortalama onay süresi 80 saniye',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-carbon-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500 mb-2">
            Sanayiden Gerçek Deneyimler
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            Türkiye'nin Dört Bir Yanındaki <br />
            <span className="text-amber-500">Ustalardan Doğrudan Geri Bildirimler.</span>
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base mt-3">
            Oto sanayi jargonunu ve usta-müşteri ilişkisini bizzat yaşayan dükkanların tecrübeleri.
          </p>
        </div>

        {/* Testimonials 3 Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-carbon-850 border border-carbon-700/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-industrial relative group hover:border-amber-500/40 transition-all"
            >
              <div className="space-y-4">
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-carbon-200 leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-carbon-750 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-carbon-50 font-heading">
                      {t.name}
                    </h4>
                    <p className="text-xs text-amber-400 font-medium">{t.title}</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-carbon-800 border border-carbon-700 flex items-center justify-center text-carbon-300">
                    <Wrench className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-carbon-400 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-carbon-500" />
                  <span>{t.location}</span>
                </div>

                <div className="mt-2 pt-2 border-t border-carbon-800 text-[11px] font-mono text-emerald-400 font-semibold">
                  ✓ {t.stat}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
