import React from 'react';
import CustomerApprovalView from '@/components/customer/CustomerApprovalView';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 0; // Always fresh for customer approval

export default async function PublicCustomerApprovalPage({
  params,
  searchParams,
}: {
  params: { ticketId: string };
  searchParams: { t?: string };
}) {
  const supabase = createClient();
  const token = searchParams.t || '';

  // Fetch ticket details
  const { data: ticket } = await supabase
    .from('tickets')
    .select('*, inspection_items(*), shops(*)')
    .eq('id', params.ticketId)
    .single();

  // Fallback demo object if DB ticket not yet seeded in dev environment
  const demoTicket = ticket || {
    id: params.ticketId,
    token: token || 'demo-token',
    plate_number: '34 ABC 123',
    customer_name: 'Sayın Müşterimiz',
    status: 'sent',
    grand_total: 2300,
    shops: {
      name: 'Özcan Oto Tamir & Bakım Servisi',
      phone: '0532 123 45 67',
    },
    inspection_items: [
      {
        id: 'item-1',
        title: 'Ön Fren Balatası Değişimi (Aşınmış Parça)',
        description: 'Ön balatalar kritik kalınlık seviyesinin (2mm) altına düşmüştür. Güvenlik riski taşımaktadır.',
        annotated_image_url: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
        part_price: 1800,
        labor_price: 500,
        is_approved: null,
      },
      {
        id: 'item-2',
        title: 'Fren Hidrolik Sıvısı Yenileme',
        description: 'Hidrolik sıvısı nem oranı yüksek çıkmıştır.',
        annotated_image_url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
        part_price: 300,
        labor_price: 200,
        is_approved: null,
      },
    ],
  };

  return <CustomerApprovalView ticket={demoTicket} />;
}
