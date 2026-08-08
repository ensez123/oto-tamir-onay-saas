'use client';

import React, { useState } from 'react';
import { submitCustomerApproval } from '@/lib/actions/customer-actions';
import { CheckCircle2, XCircle, ShieldCheck, Wrench, AlertTriangle, Send } from 'lucide-react';

interface InspectionItem {
  id: string;
  title: string;
  description?: string;
  annotated_image_url: string;
  part_price: number;
  labor_price: number;
  is_approved?: boolean | null;
}

interface TicketData {
  id: string;
  token: string;
  plate_number: string;
  customer_name?: string;
  status: string;
  grand_total: number;
  inspection_items: InspectionItem[];
  shops?: {
    name: string;
    phone: string;
    logo_url?: string;
  };
}

export default function CustomerApprovalView({ ticket }: { ticket: TicketData }) {
  const [selectedItems, setSelectedItems] = useState<string[]>(
    ticket.inspection_items.map((i) => i.id)
  );
  const [customerNote, setCustomerNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resultStatus, setResultStatus] = useState<string | null>(
    ticket.status === 'draft' || ticket.status === 'sent' ? null : ticket.status
  );

  const toggleItem = (itemId: string) => {
    if (selectedItems.includes(itemId)) {
      setSelectedItems(selectedItems.filter((id) => id !== itemId));
    } else {
      setSelectedItems([...selectedItems, itemId]);
    }
  };

  // Calculate dynamic total based on currently selected items
  const currentTotal = ticket.inspection_items
    .filter((i) => selectedItems.includes(i.id))
    .reduce((sum, item) => sum + Number(item.part_price) + Number(item.labor_price), 0);

  const handleApproveAll = async () => {
    setIsSubmitting(true);
    const res = await submitCustomerApproval({
      ticketId: ticket.id,
      token: ticket.token,
      approvedItemIds: selectedItems,
      customerNote,
    });

    setIsSubmitting(false);
    if (res.success) {
      setResultStatus(res.data?.status || 'approved');
    } else {
      alert('Hata: ' + res.error);
    }
  };

  if (resultStatus) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl flex flex-col items-center gap-4">
          {resultStatus === 'approved' || resultStatus === 'partially_approved' ? (
            <>
              <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-bold text-white">Onayınız Alındı!</h2>
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-blue-400">{ticket.plate_number}</span> plakalı aracınızın tamir işlemleri ustanız tarafından başlatılmıştır.
              </p>
              <div className="w-full bg-slate-800/80 rounded-xl p-4 border border-slate-700 text-left text-xs space-y-2 text-slate-300">
                <div className="flex justify-between">
                  <span>Onaylanan Kalem Sayısı:</span>
                  <span className="font-semibold text-white">{selectedItems.length} / {ticket.inspection_items.length}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-green-400 pt-2 border-t border-slate-700">
                  <span>Toplam Onaylanan Tutar:</span>
                  <span>{currentTotal.toLocaleString('tr-TR')} TL</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
                <XCircle className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-bold text-white">İşlem Reddedildi</h2>
              <p className="text-sm text-slate-300">
                Tercihiniz tamirhanenize iletildi. Detaylar için dükkanınızla iletişime geçebilirsiniz.
              </p>
            </>
          )}

          <div className="pt-4 border-t border-slate-800 w-full text-xs text-slate-500 flex items-center justify-center gap-1">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            Güvenli Oto Onay Sistemi
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28">
      {/* Header Bar */}
      <header className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center font-bold text-lg">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">
              {ticket.shops?.name || 'Oto Tamir Servisi'}
            </h1>
            <p className="text-xs text-slate-400">Dijital Araç Hasar & Onay Formu</p>
          </div>
        </div>
        <div className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 text-xs font-mono font-bold text-blue-400 tracking-wider">
          {ticket.plate_number}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto p-4 space-y-6">
        {/* Banner Alert */}
        <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl p-3.5 flex items-start gap-3 text-xs text-blue-200">
          <AlertTriangle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-white">Ustanız Tarafından Tespit Edilen Arızalar</p>
            <p className="mt-0.5 opacity-90">
              Aşağıdaki fotoğraflarda işaretli bölgeleri inceleyerek onaylamak istediğiniz parçaları seçebilirsiniz.
            </p>
          </div>
        </div>

        {/* Inspection Items List */}
        <div className="space-y-4">
          {ticket.inspection_items.map((item, idx) => {
            const isSelected = selectedItems.includes(item.id);
            const itemTotal = Number(item.part_price) + Number(item.labor_price);

            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`bg-slate-900 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-500 ring-1 ring-blue-500/50 shadow-lg shadow-blue-500/10'
                    : 'border-slate-800 opacity-60 hover:opacity-100'
                }`}
              >
                {/* Annotated Photo */}
                <div className="relative aspect-video bg-black/60 overflow-hidden">
                  <img
                    src={item.annotated_image_url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-semibold text-white border border-white/10">
                    Kalem #{idx + 1}
                  </div>
                  <div
                    className={`absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isSelected ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-800/80 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <span className="text-base font-extrabold text-green-400 whitespace-nowrap">
                      {itemTotal.toLocaleString('tr-TR')} TL
                    </span>
                  </div>

                  {item.description && (
                    <p className="text-xs text-slate-300 bg-slate-800/50 p-2.5 rounded-lg border border-slate-800">
                      💬 <span className="font-semibold text-slate-200">Usta Notu:</span> {item.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/60">
                    <span>Parça: {Number(item.part_price).toLocaleString('tr-TR')} TL</span>
                    <span>İşçilik: {Number(item.labor_price).toLocaleString('tr-TR')} TL</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customer Note Input */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2">
          <label className="block text-xs font-medium text-slate-300">
            Ustanıza Notunuz (Opsiyonel)
          </label>
          <textarea
            value={customerNote}
            onChange={(e) => setCustomerNote(e.target.value)}
            placeholder="Örn: Saat 17:00'ye kadar teslim alabilir miyim?"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            rows={2}
          />
        </div>
      </main>

      {/* Sticky Bottom Approval Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 p-4 shadow-2xl">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">Seçili Onay Tutarı</div>
            <div className="text-xl font-black text-green-400">
              {currentTotal.toLocaleString('tr-TR')} TL
            </div>
          </div>

          <button
            type="button"
            disabled={isSubmitting || selectedItems.length === 0}
            onClick={handleApproveAll}
            className="px-6 py-3.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-green-600/30 transition-all active:scale-95 disabled:opacity-40"
          >
            <Send className="w-5 h-5" />
            {isSubmitting ? 'Onaylanıyor...' : 'ONAYLIYORUM VE BAŞLATIN'}
          </button>
        </div>
      </div>
    </div>
  );
}
