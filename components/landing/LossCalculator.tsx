'use client';

import React, { useState } from 'react';
import { Calculator, TrendingDown, ArrowRight, CheckCircle, AlertCircle, Wrench } from 'lucide-react';
import Link from 'next/link';

export default function LossCalculator() {
  const [liftCount, setLiftCount] = useState<number>(3);
  const [dailyCars, setDailyCars] = useState<number>(5);
  const [waitMinutes, setWaitMinutes] = useState<number>(60);

  // Math calculations
  const workingDays = 26;
  const totalMonthlyWaitMinutes = dailyCars * waitMinutes * workingDays;
  const lostHoursMonthly = Math.round(totalMonthlyWaitMinutes / 60);
  
  // 450 TL/hour estimated shop labor & lift occupancy capacity value
  const hourlyLiftValue = 450;
  const lostRevenueMonthly = lostHoursMonthly * hourlyLiftValue;

  // With TamirOnay (reduced to 3 mins average)
  const savedMinutesMonthly = dailyCars * (waitMinutes - 3) * workingDays;
  const savedHoursMonthly = Math.max(0, Math.round(savedMinutesMonthly / 60));
  const savedRevenueMonthly = savedHoursMonthly * hourlyLiftValue;

  return (
    <section id="kayip-hesapla" className="py-20 sm:py-28 bg-carbon-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase">
            <Calculator className="w-3.5 h-3.5" />
            İnteraktif Ciro & Lift Kayıp Hesaplayıcı
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-carbon-50 font-heading">
            Dükkanınız Telefonda Onay Beklerken <br />
            <span className="text-amber-500">Ayda Kaç TL Kaybediyor?</span>
          </h2>
          <p className="text-carbon-300 text-sm sm:text-base max-w-xl mx-auto">
            Liftte asılı kalan her araba, dükkana girmeyi bekleyen diğer müşterinin kaçması demektir. Kendi dükkan verilerinizle hesaplayın.
          </p>
        </div>

        {/* Calculator Widget Box */}
        <div className="max-w-4xl mx-auto bg-carbon-850 border border-carbon-700 rounded-2xl p-6 sm:p-10 shadow-industrial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Sliders Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Slider 1: Lift Sayısı */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-carbon-200">
                    Dükkandaki Aktif Lift Sayısı:
                  </label>
                  <span className="font-mono font-bold text-amber-400 bg-carbon-800 px-2.5 py-1 rounded-md border border-carbon-700">
                    {liftCount} Lift
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={liftCount}
                  onChange={(e) => setLiftCount(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-carbon-750 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-carbon-400 font-mono">
                  <span>1 Lift</span>
                  <span>5 Lift</span>
                  <span>10+ Lift</span>
                </div>
              </div>

              {/* Slider 2: Günlük Onay Bekleyen Araç */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-carbon-200">
                    Günde Ek Parça Onayı Gereken Araç Sayısı:
                  </label>
                  <span className="font-mono font-bold text-amber-400 bg-carbon-800 px-2.5 py-1 rounded-md border border-carbon-700">
                    {dailyCars} Araç / Gün
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={dailyCars}
                  onChange={(e) => setDailyCars(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-carbon-750 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-carbon-400 font-mono">
                  <span>1 Araç</span>
                  <span>10 Araç</span>
                  <span>20 Araç</span>
                </div>
              </div>

              {/* Slider 3: Ortalama Telefon Bekleme Süresi */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-carbon-200">
                    Müşterinin Telefonu Açıp Karar Verme Süresi:
                  </label>
                  <span className="font-mono font-bold text-amber-400 bg-carbon-800 px-2.5 py-1 rounded-md border border-carbon-700">
                    {waitMinutes} Dakika
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="180"
                  step="15"
                  value={waitMinutes}
                  onChange={(e) => setWaitMinutes(Number(e.target.value))}
                  className="w-full accent-amber-500 bg-carbon-750 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-carbon-400 font-mono">
                  <span>15 dk (Hızlı)</span>
                  <span>60 dk (Ortalama)</span>
                  <span>3 Saat (Geç)</span>
                </div>
              </div>
            </div>

            {/* Right Result Column (5 cols) */}
            <div className="lg:col-span-5 bg-carbon-900 border border-carbon-750 rounded-xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="border-b border-carbon-800 pb-3">
                  <div className="text-[11px] font-mono text-carbon-400 uppercase">
                    Telefonla Onayda Aylık Kayıp:
                  </div>
                  <div className="text-2xl font-bold font-mono text-red-400 mt-1 flex items-baseline gap-1">
                    <span>{lostHoursMonthly} Saat</span>
                    <span className="text-xs text-red-500 font-normal">/ ay boşa gidiyor</span>
                  </div>
                  <div className="text-xs font-mono text-carbon-400 mt-0.5">
                    Kayıp Potansiyel Ciro: <span className="text-red-300 font-bold">~{lostRevenueMonthly.toLocaleString('tr-TR')} TL</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-[11px] font-mono text-emerald-400 font-semibold uppercase">
                    TamirOnay ile Geri Kazanılan Değer:
                  </div>
                  <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">
                    +{savedRevenueMonthly.toLocaleString('tr-TR')} TL
                  </div>
                  <div className="text-xs text-carbon-300 mt-1">
                    Ayda fazladan <strong>{savedHoursMonthly} saat</strong> lift kapasitesi açılır.
                  </div>
                </div>
              </div>

              <Link
                href="/dukkan/yeni-kayit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-carbon-950 font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_14px_0_rgba(245,158,11,0.3)] active:scale-95"
              >
                <span>Bu Kaybı Sıfırlayın</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
