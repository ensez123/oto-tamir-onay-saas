'use client';

import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Wrench, AlertTriangle, Send, BellRing, RotateCcw, Clock, ExternalLink } from 'lucide-react';

interface MockItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  partPrice: number;
  laborPrice: number;
  highlightText: string;
}

const INITIAL_ITEMS: MockItem[] = [
  {
    id: 'item-1',
    name: 'Ön Fren Balatası Değişimi',
    description: 'Aşınma sensörü sınırda, 2mm altına inmiş.',
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
    partPrice: 1800,
    laborPrice: 400,
    highlightText: 'Aşınmış Yüzey İşaretlendi',
  },
  {
    id: 'item-2',
    name: 'V-Kayışı & Gergi Rulmanı',
    description: 'Kanal aralarında mikro çatlaklar ve ötme mevcut.',
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
    partPrice: 1400,
    laborPrice: 350,
    highlightText: 'Kılcal Çatlaklar',
  },
];

export default function HeroInteractivePreview() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['item-1', 'item-2']);
  const [isApproved, setIsApproved] = useState(false);
  const [showTabletNotification, setShowTabletNotification] = useState(false);

  const toggleItem = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const totalPart = INITIAL_ITEMS.filter((i) => selectedIds.includes(i.id)).reduce(
    (sum, i) => sum + i.partPrice,
    0
  );
  const totalLabor = INITIAL_ITEMS.filter((i) => selectedIds.includes(i.id)).reduce(
    (sum, i) => sum + i.laborPrice,
    0
  );
  const grandTotal = totalPart + totalLabor;

  const handleApprove = () => {
    if (selectedIds.length === 0) return;
    setIsApproved(true);
    setShowTabletNotification(true);
  };

  const handleReset = () => {
    setIsApproved(false);
    setShowTabletNotification(false);
    setSelectedIds(['item-1', 'item-2']);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Floating Simulated Mechanic Tablet Notification Badge */}
      <div
        className={`absolute -top-5 -right-3 z-30 transition-all duration-500 transform ${
          showTabletNotification
            ? 'opacity-100 translate-y-0 scale-100 shadow-[0_0_30px_rgba(16,185,129,0.35)]'
            : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
      >
        <div className="bg-emerald-950 border-2 border-emerald-500/80 rounded-xl p-3 flex items-center gap-3 text-emerald-100 shadow-2xl">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-carbon-950 font-bold shrink-0 animate-bounce">
            <BellRing className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5 font-mono">
              <span className="bg-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-300">34 ABC 789</span>
              <span>ONAYLANDI!</span>
            </div>
            <div className="text-[10px] text-emerald-300/90 font-medium">
              Usta Tableti: Parça siparişine geçebilirsiniz.
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Device Container */}
      <div className="bg-carbon-850 border border-carbon-700 rounded-2xl p-4 sm:p-6 shadow-industrial relative overflow-hidden">
        {/* Top Mini Header / Sim Info */}
        <div className="flex items-center justify-between border-b border-carbon-700/80 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[11px] font-mono font-medium text-carbon-300">
              Canlı Müşteri WhatsApp Görünümü
            </span>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-[11px] font-medium text-carbon-400 hover:text-amber-400 transition-colors"
            title="Simülatörü Sıfırla"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Sıfırla</span>
          </button>
        </div>

        {/* Customer Header inside Card */}
        <div className="bg-carbon-800 rounded-xl p-3.5 border border-carbon-700 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-carbon-50">Özcan Oto Servis</div>
              <div className="text-[11px] text-carbon-400">Dijital Muayene & Onay Formu</div>
            </div>
          </div>
          <div className="bg-carbon-900 border border-carbon-700 px-2.5 py-1 rounded-md text-xs font-mono font-bold text-amber-400 tracking-wider">
            34 ABC 789
          </div>
        </div>

        {isApproved ? (
          /* Approved State Screen */
          <div className="bg-carbon-900 border border-emerald-500/40 rounded-xl p-6 text-center space-y-4 py-8">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto ring-4 ring-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white font-heading">Onayınız Ustanıza İletildi!</h4>
              <p className="text-xs text-carbon-300 mt-1 max-w-xs mx-auto">
                <span className="font-mono font-bold text-amber-400">34 ABC 789</span> plakalı aracınızın seçilen kalemleri için montaj hazırlığı başladı.
              </p>
            </div>

            <div className="bg-carbon-800/80 rounded-lg p-3 border border-carbon-700 text-left text-xs space-y-1.5 font-mono">
              <div className="flex justify-between text-carbon-300">
                <span>Onaylanan Kalem:</span>
                <span className="text-white font-bold">{selectedIds.length} Parça</span>
              </div>
              <div className="flex justify-between text-carbon-300">
                <span>İşçilik Tutarı:</span>
                <span className="text-white">{totalLabor.toLocaleString('tr-TR')} TL</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-emerald-400 pt-2 border-t border-carbon-700">
                <span>Toplam Tutar:</span>
                <span>{grandTotal.toLocaleString('tr-TR')} TL</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-2.5 bg-carbon-800 hover:bg-carbon-750 text-xs text-carbon-200 font-semibold rounded-lg border border-carbon-700 transition-colors"
            >
              Yeniden Test Et
            </button>
          </div>
        ) : (
          /* Interactive Item Picker */
          <div className="space-y-3">
            <p className="text-[11px] font-medium text-carbon-400 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>Onaylamak istediğiniz parçaları işaretleyin (İnteraktif):</span>
            </p>

            {INITIAL_ITEMS.map((item) => {
              const isChecked = selectedIds.includes(item.id);
              const itemTotal = item.partPrice + item.laborPrice;

              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`group rounded-xl p-3 border transition-all cursor-pointer select-none ${
                    isChecked
                      ? 'bg-carbon-800 border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.08)]'
                      : 'bg-carbon-900/60 border-carbon-750 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Thumbnail Photo with simulated red marker */}
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-carbon-700 bg-black">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Red circle annotation overlay */}
                      <div className="absolute inset-2 border-2 border-red-500 rounded-full animate-pulse opacity-90"></div>
                      <div className="absolute bottom-0 inset-x-0 bg-black/80 text-[8px] text-center font-mono py-0.5 text-amber-300">
                        {item.highlightText}
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-carbon-50 leading-tight">
                          {item.name}
                        </h4>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-amber-500 text-carbon-950'
                              : 'bg-carbon-700 text-transparent'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      <p className="text-[10px] text-carbon-400 mt-1 line-clamp-1">
                        {item.description}
                      </p>

                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-carbon-700/60 text-[11px] font-mono">
                        <span className="text-carbon-400">
                          {item.partPrice} TL + {item.laborPrice} TL işçilik
                        </span>
                        <span className="font-bold text-amber-400">
                          {itemTotal.toLocaleString('tr-TR')} TL
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Live Total & Approval CTA Bar */}
            <div className="bg-carbon-900 border border-carbon-700 rounded-xl p-3.5 mt-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] text-carbon-400 uppercase tracking-wider font-mono">
                  Toplam Onaylanan Tutar
                </div>
                <div className="text-base font-mono font-bold text-emerald-400">
                  {grandTotal.toLocaleString('tr-TR')} TL
                </div>
              </div>

              <button
                type="button"
                onClick={handleApprove}
                disabled={selectedIds.length === 0}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-[0_4px_14px_0_rgba(16,185,129,0.3)] transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ONAYLA & BAŞLAT</span>
              </button>
            </div>
          </div>
        )}

        {/* Micro Guarantee Note */}
        <div className="mt-3 pt-2.5 border-t border-carbon-700/60 flex items-center justify-between text-[10px] text-carbon-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            256-Bit SSL Şifreli Usta Paneli
          </span>
          <span className="font-mono text-carbon-400">WhatsApp Deep-Link v2.4</span>
        </div>
      </div>
    </div>
  );
}
