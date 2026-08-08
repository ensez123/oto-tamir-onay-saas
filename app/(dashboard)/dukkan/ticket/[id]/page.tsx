import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { generateWhatsAppLink } from '@/lib/utils/whatsapp';
import { ArrowLeft, MessageSquare, CheckCircle2, Clock, XCircle, ExternalLink, Wrench } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 0;

export default async function TicketDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();

  const { data: ticket } = await supabase
    .from('tickets')
    .select('*, inspection_items(*), shops(*)')
    .eq('id', params.id)
    .single();

  const ticketData = ticket || {
    id: params.id,
    plate_number: '34 ABC 789',
    customer_name: 'Ahmet Yılmaz',
    customer_phone: '905321234567',
    status: 'approved',
    token: 'demo-token-123',
    total_parts_amount: 3000,
    total_labor_amount: 600,
    grand_total: 3600,
    created_at: new Date().toISOString(),
    inspection_items: [
      {
        id: 'item-1',
        title: 'Ön Fren Balatası Değişimi',
        description: 'Aşınma limitinin altına düşmüş.',
        annotated_image_url: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
        part_price: 1800,
        labor_price: 400,
        is_approved: true,
      },
      {
        id: 'item-2',
        title: 'Fren Diski Torna / Değişimi',
        description: 'Yüzeyde derin çizikler mevcut.',
        annotated_image_url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
        part_price: 1200,
        labor_price: 200,
        is_approved: true,
      },
    ],
  };

  const whatsappUrl = generateWhatsAppLink(
    ticketData.customer_phone,
    ticketData.plate_number,
    ticketData.id,
    ticketData.token
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dukkan" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="font-mono bg-slate-800 px-2 py-0.5 rounded text-blue-400 border border-slate-700">
                {ticketData.plate_number}
              </span>
            </h1>
            <p className="text-xs text-slate-400">{ticketData.customer_name} ({ticketData.customer_phone})</p>
          </div>
        </div>

        <Link
          href={`/v/${ticketData.id}?t=${ticketData.token}`}
          target="_blank"
          className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-blue-400 hover:bg-slate-800 flex items-center gap-1"
        >
          <ExternalLink className="w-4 h-4" />
          Müşteri Görünümü
        </Link>
      </div>

      {/* WhatsApp Action Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Onay Durumu:</span>
          {ticketData.status === 'approved' ? (
            <span className="text-green-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> ONAYLANDI
            </span>
          ) : ticketData.status === 'partially_approved' ? (
            <span className="text-yellow-400 font-bold flex items-center gap-1">
              <Clock className="w-4 h-4" /> KISMİ ONAY
            </span>
          ) : (
            <span className="text-blue-400 font-bold flex items-center gap-1">
              <Clock className="w-4 h-4" /> BEKLİYOR
            </span>
          )}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 bg-green-600 hover:bg-green-500 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-green-600/30 transition-all active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          WhatsApp ile Tekrar Gönder / Hatırlat
        </a>
      </div>

      {/* Items List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hasar & Parça Kalemleri</h3>

        {ticketData.inspection_items.map((item: any, idx: number) => (
          <div key={item.id || idx} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-white">{item.title}</span>
              <span className="font-mono text-sm font-bold text-green-400">
                {(Number(item.part_price) + Number(item.labor_price)).toLocaleString('tr-TR')} TL
              </span>
            </div>

            {item.annotated_image_url && (
              <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 bg-black">
                <img src={item.annotated_image_url} alt={item.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
              <span>Parça: {item.part_price} TL | İşçilik: {item.labor_price} TL</span>
              {item.is_approved === true ? (
                <span className="text-green-400 font-semibold">Onaylandı</span>
              ) : item.is_approved === false ? (
                <span className="text-red-400 font-semibold">Reddedildi</span>
              ) : (
                <span className="text-slate-500">Bekliyor</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
