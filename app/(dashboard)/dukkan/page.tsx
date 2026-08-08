import React from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { PlusCircle, Search, Clock, CheckCircle2, XCircle, ChevronRight, MessageSquare } from 'lucide-react';

export const revalidate = 0; // Dynamic route

export default async function DukkanDashboardPage() {
  const supabase = createClient();

  // Fetch recent tickets
  const { data: tickets } = await supabase
    .from('tickets')
    .select('*, inspection_items(count)')
    .order('created_at', { ascending: false });

  const ticketList = tickets || [
    {
      id: 'demo-1',
      plate_number: '34 ABC 789',
      customer_name: 'Ahmet Yılmaz',
      customer_phone: '905321234567',
      status: 'approved',
      grand_total: 3600,
      created_at: new Date().toISOString(),
      token: 'demo-token-1',
    },
    {
      id: 'demo-2',
      plate_number: '06 ET 4521',
      customer_name: 'Mehmet Kaya',
      customer_phone: '905339876543',
      status: 'sent',
      grand_total: 1800,
      created_at: new Date(Date.now() - 3600000).toISOString(),
      token: 'demo-token-2',
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-500/10 border border-green-500/30 text-green-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            ONAYLANDI
          </span>
        );
      case 'partially_approved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-500/10 border border-yellow-500/30 text-yellow-400">
            <Clock className="w-3.5 h-3.5" />
            KISMİ ONAY
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400">
            <XCircle className="w-3.5 h-3.5" />
            REDDEDİLDİ
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <MessageSquare className="w-3.5 h-3.5" />
            MÜŞTERİDE BEKLİYOR
          </span>
        );
    }
  };

  return (
    <div className="space-y-5">
      {/* Search & Action Banner */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Plaka veya Telefon Ara..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Title */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-300">Aktif İş Emirleri & Hasar Kayıtları</h2>
        <span className="text-xs text-slate-500 font-mono">{ticketList.length} Kayıt</span>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {ticketList.map((t: any) => (
          <Link
            key={t.id}
            href={`/dukkan/ticket/${t.id}`}
            className="block bg-slate-900 hover:bg-slate-800/80 border border-slate-800 rounded-xl p-4 transition-all active:scale-[0.99] group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="bg-slate-800 text-white font-mono font-bold text-sm px-2.5 py-1 rounded-lg border border-slate-700 tracking-wider">
                  {t.plate_number}
                </span>
                <span className="text-xs text-slate-400">{t.customer_name || 'Müşteri'}</span>
              </div>
              {getStatusBadge(t.status)}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 text-xs">
              <div className="text-slate-400">
                Tutar: <span className="font-bold text-green-400">{Number(t.grand_total || 0).toLocaleString('tr-TR')} TL</span>
              </div>

              <div className="flex items-center gap-1 text-blue-400 group-hover:translate-x-0.5 transition-transform font-medium">
                Detay & WhatsApp
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Add CTA */}
      <Link
        href="/dukkan/yeni-kayit"
        className="w-full py-4 border-2 border-dashed border-slate-800 hover:border-blue-500/50 bg-slate-900/40 rounded-xl flex items-center justify-center gap-2 text-slate-400 hover:text-blue-400 text-xs font-semibold transition-all"
      >
        <PlusCircle className="w-5 h-5" />
        Yeni Araç Hasar Çekimi Başlat (15s)
      </Link>
    </div>
  );
}
