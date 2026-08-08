'use server';

import { createClient } from '@/lib/supabase/server';
import { generateWhatsAppLink } from '@/lib/utils/whatsapp';
import { revalidatePath } from 'next/cache';

export interface InspectionItemInput {
  title: string;
  description?: string;
  partPrice: number;
  laborPrice: number;
  annotatedImageBase64: string; // Base64 data URL from canvas
}

export interface CreateTicketPayload {
  plateNumber: string;
  customerName?: string;
  customerPhone: string;
  items: InspectionItemInput[];
}

export async function createInspectionTicket(payload: CreateTicketPayload) {
  const supabase = createClient();

  // 1. Check shop session
  // For demo/MVP, if no authenticated shop, fallback to demo shop ID or fetch first shop
  let shopId = '00000000-0000-0000-0000-000000000000';
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('shop_id')
      .eq('id', user.id)
      .single();

    if (profile?.shop_id) {
      shopId = profile.shop_id;
    }
  } else {
    // Demo fallback shop for testing
    const { data: shop } = await supabase.from('shops').select('id').limit(1).single();
    if (shop) shopId = shop.id;
  }

  // 2. Insert new ticket
  const { data: ticket, error: ticketError } = await supabase
    .from('tickets')
    .insert({
      shop_id: shopId,
      plate_number: payload.plateNumber.toUpperCase().trim(),
      customer_name: payload.customerName || 'Müşteri',
      customer_phone: payload.customerPhone.trim(),
      status: 'draft',
    })
    .select('*')
    .single();

  if (ticketError || !ticket) {
    console.error('Ticket oluşturma hatası:', ticketError);
    return { success: false, error: 'İş emri oluşturulamadı: ' + ticketError?.message };
  }

  // 3. Process inspection items & upload images
  const inspectionItemsToInsert = [];
  let totalParts = 0;
  let totalLabor = 0;

  for (let i = 0; i < payload.items.length; i++) {
    const item = payload.items[i];
    totalParts += Number(item.partPrice) || 0;
    totalLabor += Number(item.laborPrice) || 0;

    // Convert Base64 image to Blob/Buffer for Supabase Storage
    const base64Data = item.annotatedImageBase64.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    const fileName = `${ticket.id}/item_${i}_${Date.now()}.jpg`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('inspection-photos')
      .upload(fileName, buffer, {
        contentType: 'image/jpeg',
        upsert: true,
      });

    let imageUrl = item.annotatedImageBase64;
    if (!uploadError && uploadData) {
      const { data: publicUrlData } = supabase.storage
        .from('inspection-photos')
        .getPublicUrl(fileName);
      imageUrl = publicUrlData.publicUrl;
    }

    inspectionItemsToInsert.push({
      ticket_id: ticket.id,
      original_image_url: imageUrl,
      annotated_image_url: imageUrl,
      title: item.title,
      description: item.description || '',
      part_price: item.partPrice,
      labor_price: item.laborPrice,
      display_order: i,
    });
  }

  // Insert items to DB
  if (inspectionItemsToInsert.length > 0) {
    const { error: itemsError } = await supabase
      .from('inspection_items')
      .insert(inspectionItemsToInsert);

    if (itemsError) {
      console.error('Kalem ekleme hatası:', itemsError);
    }
  }

  // Update total amounts & set status to 'sent'
  await supabase
    .from('tickets')
    .update({
      total_parts_amount: totalParts,
      total_labor_amount: totalLabor,
      status: 'sent',
    })
    .eq('id', ticket.id);

  // Generate WhatsApp wa.me deep link
  const whatsappUrl = generateWhatsAppLink(
    payload.customerPhone,
    payload.plateNumber,
    ticket.id,
    ticket.token
  );

  revalidatePath('/dukkan');

  return {
    success: true,
    ticketId: ticket.id,
    token: ticket.token,
    whatsappUrl,
  };
}
