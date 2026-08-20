'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Müşterimin telefonuna herhangi bir uygulama indirmesi gerekir mi?',
      a: 'Hayır, kesinlikle gerekmez. Müşterinize WhatsApp üzerinden güvenli bir bağlantı gider. Müşteri linke dokunduğunda iPhone veya Android fark etmeksizin telefonun standart tarayıcısında fotoğraf ve fiyatları görür, tek tıkla onaylar.',
    },
    {
      q: 'WhatsApp üzerinden mesaj gönderirken ek bir API veya SMS ücreti öder miyim?',
      a: 'Hayır. Sistem doğrudan telefonunuzdaki veya dükkan bilgisayarınızdaki resmi WhatsApp uygulamasını (wa.me deep-link) tetikler. Bu sayede dükkanınıza ekstra hiçbir SMS veya mesaj ücreti yansımaz.',
    },
    {
      q: 'Ellerim yağlıyken ve araç altındayken kullanmak zor mu?',
      a: 'TamirOnay, masa başı ofis çalışanları için değil, lifte giren ustalar için tasarlandı. Butonlar devasa boyutlarda, ekran geçişleri 2 adımdan ibarettir. Fotoğraf çekmek, kırmızı ok çizmek ve fiyat girmek toplamda 15 saniyenizi alır.',
    },
    {
      q: 'Sanayi dükkanımın alt katında internet çekmiyor, fotoğraflar kaybolur mu?',
      a: 'Hayır. Offline-First PWA mimarisi sayesinde internetiniz olmasa bile kameradan fotoğrafları çekip kalemleri kaydedebilirsiniz. Cihazınız internete bağlandığı ilk anda tüm veriler otomatik olarak sunucuya eşitlenir.',
    },
    {
      q: 'Müşteri onay verdiğinde kasa başında resmi kayıt sayılır mı?',
      a: 'Evet. Müşterinin hangi IP adresinden, hangi tarih ve saatte (dakika/saniye) hangi parça kalemlerini ve toplam kaç TL tutarı onayladığı dijital olarak arşivlenir. Geriye dönük sorgulamalarda delil olarak çıkarılabilir.',
    },
    {
      q: '15 günlük ücretsiz deneme için kredi kartı bilgisi girmem gerekiyor mu?',
      a: 'Hayır. Deneme sürümünü başlatırken kredi kartı gerekmez. 15 gün boyunca hiçbir taahhüt olmadan tüm özellikleri kullanabilirsiniz. Memnun kalırsanız dilediğiniz pakete geçebilirsiniz.',
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="sss" className="py-20 sm:py-28 bg-carbon-950 border-t border-carbon-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase">
            <HelpCircle className="w-3.5 h-3.5" />
            Merak Edilenler
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base">
            Oto tamirhanenizi dijitalleştirmeden önce aklınıza takılabilecek tüm soruların net yanıtları.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-carbon-900 border border-carbon-750 rounded-xl overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-carbon-50 font-heading hover:text-amber-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <div
                    className={`w-6 h-6 rounded-md bg-carbon-800 border border-carbon-700 flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-amber-400 border-amber-500/50' : 'text-carbon-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-carbon-300 leading-relaxed border-t border-carbon-800/60 pt-4 font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
