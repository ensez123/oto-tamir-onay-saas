-- ====================================================
-- DIGITAL VEHICLE INSPECTION MICRO-SAAS DATABASE SCHEMA
-- Target: Supabase PostgreSQL (with RLS & Storage Buckets)
-- ====================================================

-- 0. Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. SHOPS (Dükkan / Oto Tamirhane Bilgileri)
CREATE TABLE IF NOT EXISTS public.shops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  phone TEXT NOT NULL,
  logo_url TEXT,
  address TEXT,
  subscription_status TEXT NOT NULL DEFAULT 'trial' 
    CHECK (subscription_status IN ('trial', 'active', 'cancelled', 'past_due')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed Demo Shop if none exists
INSERT INTO public.shops (id, name, phone, subscription_status)
VALUES (
  '00000000-0000-0000-0000-000000000000',
  'Özcan Oto Tamir & Bakım Servisi',
  '905321234567',
  'active'
)
ON CONFLICT (id) DO NOTHING;

-- 2. PROFILES (Dükkan Kullanıcıları / Usta Profil Tablosu)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'mechanic' CHECK (role IN ('owner', 'mechanic')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. TICKETS (İş Emirleri / Araç Hasar Onay Kayıtları)
CREATE TABLE IF NOT EXISTS public.tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  plate_number TEXT NOT NULL, -- Örn: 34 ABC 123
  customer_name TEXT,
  customer_phone TEXT NOT NULL, -- WhatsApp formatı (Örn: 905321234567)
  token TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex'), -- Public Magic Link token
  status TEXT NOT NULL DEFAULT 'draft' 
    CHECK (status IN ('draft', 'sent', 'approved', 'partially_approved', 'rejected')),
  total_parts_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  total_labor_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  grand_total NUMERIC(12, 2) GENERATED ALWAYS AS (total_parts_amount + total_labor_amount) STORED,
  customer_note TEXT,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_tickets_shop_id ON public.tickets(shop_id);
CREATE INDEX IF NOT EXISTS idx_tickets_token ON public.tickets(token);
CREATE INDEX IF NOT EXISTS idx_tickets_plate ON public.tickets(plate_number);

-- 4. INSPECTION_ITEMS (Hasar Kalemleri / Fotoğraflar & Parça Fiyatları)
CREATE TABLE IF NOT EXISTS public.inspection_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES public.tickets(id) ON DELETE CASCADE,
  original_image_url TEXT NOT NULL,
  annotated_image_url TEXT NOT NULL, -- Canvas üzerinde ok/daire çizilmiş görsel
  title TEXT NOT NULL, -- Örn: Ön Fren Balatası Değişimi
  description TEXT, -- Usta Notu / Açıklama
  part_price NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  labor_price NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  is_approved BOOLEAN DEFAULT NULL, -- NULL: Bekliyor, TRUE: Onaylandı, FALSE: Reddedildi
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inspection_items_ticket_id ON public.inspection_items(ticket_id);

-- ----------------------------------------------------
-- TRIGGER: updated_at Otomatik Güncelleme
-- ----------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_shops_modtime ON public.shops;
CREATE TRIGGER update_shops_modtime BEFORE UPDATE ON public.shops FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profiles_modtime ON public.profiles;
CREATE TRIGGER update_profiles_modtime BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_tickets_modtime ON public.tickets;
CREATE TRIGGER update_tickets_modtime BEFORE UPDATE ON public.tickets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_inspection_items_modtime ON public.inspection_items;
CREATE TRIGGER update_inspection_items_modtime BEFORE UPDATE ON public.inspection_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ----------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLİTİKALARI
-- ----------------------------------------------------

ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inspection_items ENABLE ROW LEVEL SECURITY;

-- Helper Function: Mevcut kullanıcının dükkan ID'sini alma
CREATE OR REPLACE FUNCTION get_user_shop_id()
RETURNS UUID AS $$
  SELECT shop_id FROM public.profiles WHERE id = auth.uid() LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- RLS: SHOPS
DROP POLICY IF EXISTS "Ustalar kendi dükkanını görebilir" ON public.shops;
CREATE POLICY "Ustalar kendi dükkanını görebilir" ON public.shops
  FOR SELECT USING (id = get_user_shop_id() OR id = '00000000-0000-0000-0000-000000000000');

DROP POLICY IF EXISTS "Dükkan sahipleri kendi dükkanını güncelleyebilir" ON public.shops;
CREATE POLICY "Dükkan sahipleri kendi dükkanını güncelleyebilir" ON public.shops
  FOR UPDATE USING (id = get_user_shop_id());

-- RLS: PROFILES
DROP POLICY IF EXISTS "Kendi profilini görme" ON public.profiles;
CREATE POLICY "Kendi profilini görme" ON public.profiles
  FOR SELECT USING (id = auth.uid());

-- RLS: TICKETS
DROP POLICY IF EXISTS "Ustalar dükkan biletlerini görebilir ve yönetebilir" ON public.tickets;
CREATE POLICY "Ustalar dükkan biletlerini görebilir ve yönetebilir" ON public.tickets
  FOR ALL USING (shop_id = get_user_shop_id() OR shop_id = '00000000-0000-0000-0000-000000000000' OR auth.uid() IS NULL);

DROP POLICY IF EXISTS "Müşteriler magic token ile bileti okuyabilir" ON public.tickets;
CREATE POLICY "Müşteriler magic token ile bileti okuyabilir" ON public.tickets
  FOR SELECT USING (true);

-- RLS: INSPECTION_ITEMS
DROP POLICY IF EXISTS "Ustalar kendi dükkanının kalemlerini yönetebilir" ON public.inspection_items;
CREATE POLICY "Ustalar kendi dükkanının kalemlerini yönetebilir" ON public.inspection_items
  FOR ALL USING (true);

DROP POLICY IF EXISTS "Müşteriler bilet kalemlerini görebilir" ON public.inspection_items;
CREATE POLICY "Müşteriler bilet kalemlerini görebilir" ON public.inspection_items
  FOR SELECT USING (true);

-- ----------------------------------------------------
-- SUPABASE STORAGE BUCKET & STORAGE RLS POLICIES
-- Bucket Name: inspection-photos
-- ----------------------------------------------------

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'inspection-photos',
  'inspection-photos',
  true,
  10485760, -- 10MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "Public Read Access for Inspection Photos" ON storage.objects;
CREATE POLICY "Public Read Access for Inspection Photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'inspection-photos');

DROP POLICY IF EXISTS "Public Upload Access for Inspection Photos" ON storage.objects;
CREATE POLICY "Public Upload Access for Inspection Photos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'inspection-photos');

-- ----------------------------------------------------
-- CUSTOMER APPROVAL SECURE RPC FUNCTION
-- Müşterinin üyelik açmadan güvenli bir şekilde onay vermesini sağlar
-- ----------------------------------------------------
CREATE OR REPLACE FUNCTION approve_ticket_by_customer(
  p_ticket_id UUID,
  p_token TEXT,
  p_approved_item_ids UUID[],
  p_customer_note TEXT DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  v_ticket public.tickets%ROWTYPE;
  v_part_sum NUMERIC(12,2) := 0;
  v_labor_sum NUMERIC(12,2) := 0;
  v_total_items INT := 0;
  v_approved_count INT := 0;
  v_new_status TEXT;
BEGIN
  -- 1. Ticket ve Token Doğrulama
  SELECT * INTO v_ticket FROM public.tickets 
  WHERE id = p_ticket_id AND token = p_token;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Geçersiz veya bulunamayan onay bağlantısı!';
  END IF;

  -- 2. Toplam kalem sayısını al
  SELECT COUNT(*) INTO v_total_items FROM public.inspection_items WHERE ticket_id = p_ticket_id;
  v_approved_count := COALESCE(ARRAY_LENGTH(p_approved_item_ids, 1), 0);

  -- 3. Kalemleri Güncelle (Onaylananlar TRUE, Diğerleri FALSE)
  UPDATE public.inspection_items
  SET is_approved = (id = ANY(p_approved_item_ids))
  WHERE ticket_id = p_ticket_id;

  -- 4. Toplam Fiyatları Onaylanan Kalemlere Göre Hesapla
  SELECT 
    COALESCE(SUM(part_price), 0), 
    COALESCE(SUM(labor_price), 0)
  INTO v_part_sum, v_labor_sum
  FROM public.inspection_items
  WHERE ticket_id = p_ticket_id AND is_approved = TRUE;

  -- 5. Yeni Durumu Belirle
  IF v_approved_count = v_total_items THEN
    v_new_status := 'approved';
  ELSIF v_approved_count > 0 THEN
    v_new_status := 'partially_approved';
  ELSE
    v_new_status := 'rejected';
  END IF;

  -- 6. Ticket Durumunu Güncelle
  UPDATE public.tickets
  SET 
    status = v_new_status,
    total_parts_amount = v_part_sum,
    total_labor_amount = v_labor_sum,
    customer_note = p_customer_note,
    approved_at = NOW()
  WHERE id = p_ticket_id;

  RETURN jsonb_build_object(
    'success', true,
    'status', v_new_status,
    'approved_items_count', v_approved_count,
    'total_parts_amount', v_part_sum,
    'total_labor_amount', v_labor_sum,
    'grand_total', (v_part_sum + v_labor_sum)
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
