'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface SubmitCustomerApprovalPayload {
  ticketId: string;
  token: string;
  approvedItemIds: string[];
  customerNote?: string;
}

export async function submitCustomerApproval(payload: SubmitCustomerApprovalPayload) {
  const supabase = createClient();

  try {
    const { data, error } = await supabase.rpc('approve_ticket_by_customer', {
      p_ticket_id: payload.ticketId,
      p_token: payload.token,
      p_approved_item_ids: payload.approvedItemIds,
      p_customer_note: payload.customerNote || null,
    });

    if (error) {
      console.error('Customer approval RPC error:', error);
      return { success: false, error: error.message };
    }

    revalidatePath(`/v/${payload.ticketId}`);
    revalidatePath('/dukkan');

    return {
      success: true,
      data,
    };
  } catch (err: any) {
    console.error('Unexpected error in submitCustomerApproval:', err);
    return { success: false, error: err.message || 'Onay işlemi gerçekleşirken beklenmeyen bir hata oluştu.' };
  }
}
