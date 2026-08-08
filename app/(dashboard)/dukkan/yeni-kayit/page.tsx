'use client';

import React, { useState } from 'react';
import CameraCapture from '@/components/camera/CameraCapture';
import PhotoAnnotator from '@/components/camera/PhotoAnnotator';
import { createInspectionTicket, InspectionItemInput } from '@/lib/actions/ticket-actions';
import { Camera, Plus, Trash2, Send, CheckCircle2, MessageSquare, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function YeniKayitPage() {
  const [plateNumber, setPlateNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // Photo Capture & Canvas state
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [isAnnotating, setIsAnnotating] = useState(false);

  // List of added damage items
  const [items, setItems] = useState<InspectionItemInput[]>([]);

  // Item form inputs
  const [currentTitle, setCurrentTitle] = useState('');
  const [currentPartPrice, setCurrentPartPrice] = useState('');
  const [currentLaborPrice, setCurrentLaborPrice] = useState('');
  const [currentAnnotatedBase64, setCurrentAnnotatedBase64] = useState<string | null>(null);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdWhatsappUrl, setCreatedWhatsappUrl] = useState<string | null>(null);

  const handlePhotoCaptured = (_blob: Blob, previewUrl: string) => {
    setCapturedPhotoUrl(previewUrl);
    setIsAnnotating(true);
  };

  const handleCanvasSave = (annotatedBlob: Blob) => {
    const reader = new FileReader();
    reader.readAsDataURL(annotatedBlob);
    reader.onloadend = () => {
      const base64data = reader.result as string;
      setCurrentAnnotatedBase64(base64data);
      setIsAnnotating(false);
    };
  };

  const handleAddItem = () => {
    if (!currentTitle || !currentAnnotatedBase64) {
      alert('Lütfen parça adı girin ve fotoğrafı işaretleyin!');
      return;
    }

    setItems([
      ...items,
      {
        title: currentTitle,
        partPrice: parseFloat(currentPartPrice) || 0,
        laborPrice: parseFloat(currentLaborPrice) || 0,
        annotatedImageBase64: currentAnnotatedBase64,
      },
    ]);

    // Reset current item inputs
    setCurrentTitle('');
    setCurrentPartPrice('');
    setCurrentLaborPrice('');
    setCapturedPhotoUrl(null);
    setCurrentAnnotatedBase64(null);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, idx) => idx !== index));
  };

  const handleSubmitTicket = async () => {
    if (!plateNumber || !customerPhone) {
      alert('Lütfen Plaka ve Müşteri Telefonu girin!');
      return;
    }

    if (items.length === 0) {
      alert('Lütfen en az 1 adet fotoğraflı arızalı parça ekleyin!');
      return;
    }

    setIsSubmitting(true);

    const res = await createInspectionTicket({
      plateNumber,
      customerName,
      customerPhone,
      items,
    });

    setIsSubmitting(false);

    if (res.success && res.whatsappUrl) {
      setCreatedWhatsappUrl(res.whatsappUrl);
      // Automatically open WhatsApp in new tab / app
      window.open(res.whatsappUrl, '_blank');
    } else {
      alert('Hata: ' + res.error);
    }
  };

  if (createdWhatsappUrl) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 space-y-6">
        <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center animate-bounce">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">İş Emri Oluşturuldu!</h2>
          <p className="text-xs text-slate-400">
            <span className="font-bold text-white">{plateNumber.toUpperCase()}</span> için onay bağlantısı hazırlandı.
          </p>
        </div>

        <a
          href={createdWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full max-w-sm py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-green-600/30 transition-all text-base active:scale-95"
        >
          <MessageSquare className="w-6 h-6" />
          WhatsApp ile Müşteriye Gönder
        </a>

        <Link
          href="/dukkan"
          className="text-xs text-slate-400 hover:text-white underline pt-4"
        >
          Dükkan Paneline Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header & Back */}
      <div className="flex items-center gap-3">
        <Link href="/dukkan" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-lg font-bold text-white">Yeni Araç Hasar Çekimi</h1>
          <p className="text-xs text-slate-400">15 Saniyede Müşteriye Gönderim Hazırla</p>
        </div>
      </div>

      {/* Step 1: Vehicle & Customer Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">1. Araç & Müşteri Bilgisi</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Araç Plakası *</label>
            <input
              type="text"
              placeholder="34 ABC 123"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm font-mono font-bold text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 uppercase"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Müşteri Telefonu (WhatsApp) *</label>
            <input
              type="tel"
              placeholder="0532 123 45 67"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Step 2: Damage Photos & Canvas Annotator */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
        <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider">2. Fotoğraf Çekim & Parça İşaretleme</h3>

        {isAnnotating && capturedPhotoUrl ? (
          <PhotoAnnotator
            imageSrc={capturedPhotoUrl}
            onSave={handleCanvasSave}
            onCancel={() => setIsAnnotating(false)}
          />
        ) : currentAnnotatedBase64 ? (
          /* Preview Annotated Photo & Price Form */
          <div className="space-y-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-800 bg-black">
              <img src={currentAnnotatedBase64} alt="İşaretli Hasar" className="w-full h-full object-contain" />
              <button
                type="button"
                onClick={() => {
                  setCurrentAnnotatedBase64(null);
                  setCapturedPhotoUrl(null);
                }}
                className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-md text-xs"
              >
                Yeniden Çek
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Değişecek Parça / İşlem Adı *</label>
                <input
                  type="text"
                  placeholder="Örn: Ön Fren Balatası Değişimi"
                  value={currentTitle}
                  onChange={(e) => setCurrentTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Parça Fiyatı (TL)</label>
                  <input
                    type="number"
                    placeholder="1800"
                    value={currentPartPrice}
                    onChange={(e) => setCurrentPartPrice(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">İşçilik Fiyatı (TL)</label>
                  <input
                    type="number"
                    placeholder="500"
                    value={currentLaborPrice}
                    onChange={(e) => setCurrentLaborPrice(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddItem}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20"
              >
                <Plus className="w-4 h-4" />
                Bu Parçayı Listeye Ekle
              </button>
            </div>
          </div>
        ) : (
          <CameraCapture onPhotoCaptured={handlePhotoCaptured} />
        )}
      </div>

      {/* Added Items Preview List */}
      {items.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-green-400 uppercase tracking-wider">
              Eklenen Parçalar ({items.length})
            </h3>
            <span className="text-xs font-bold text-white">
              Toplam: {items.reduce((s, i) => s + i.partPrice + i.laborPrice, 0).toLocaleString('tr-TR')} TL
            </span>
          </div>

          <div className="space-y-2">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs">
                <div className="flex items-center gap-3">
                  <img src={item.annotatedImageBase64} alt={item.title} className="w-12 h-12 object-cover rounded-md border border-slate-800" />
                  <div>
                    <div className="font-bold text-white">{item.title}</div>
                    <div className="text-[10px] text-slate-400">
                      Parça: {item.partPrice} TL | İşçilik: {item.laborPrice} TL
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Send via WhatsApp Action */}
      <div className="pt-2">
        <button
          type="button"
          disabled={isSubmitting || items.length === 0}
          onClick={handleSubmitTicket}
          className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-green-600/30 transition-all text-base active:scale-95 disabled:opacity-40"
        >
          <Send className="w-5 h-5" />
          {isSubmitting ? 'Hazırlanıyor...' : 'MÜŞTERİYE GÖNDER (WhatsApp wa.me)'}
        </button>
      </div>
    </div>
  );
}
