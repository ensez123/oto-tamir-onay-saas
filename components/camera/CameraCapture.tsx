'use client';

import React, { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { compressImage } from '@/lib/utils/image-compressor';

interface CameraCaptureProps {
  onPhotoCaptured: (blob: Blob, previewUrl: string) => void;
}

export default function CameraCapture({ onPhotoCaptured }: CameraCaptureProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setIsProcessing(true);

    try {
      // Compress image client-side before sending to canvas/storage
      const compressedBlob = await compressImage(file, 1600, 1600, 0.7);
      const previewUrl = URL.createObjectURL(compressedBlob);
      onPhotoCaptured(compressedBlob, previewUrl);
    } catch (err) {
      console.error('Fotoğraf işlenirken hata oluştu:', err);
      // Fallback if compression fails
      const fallbackUrl = URL.createObjectURL(file);
      onPhotoCaptured(file, fallbackUrl);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-700 bg-slate-800/60 rounded-xl hover:border-blue-500 transition-colors">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
        id="camera-file-input"
      />

      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-16 h-16 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
          {isProcessing ? (
            <RefreshCw className="w-8 h-8 animate-spin" />
          ) : (
            <Camera className="w-8 h-8" />
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Hasar Fotoğrafı Çek</h3>
          <p className="text-xs text-slate-400 mt-1">
            Kameranızı açmak veya galeriden seçmek için dokunun
          </p>
        </div>

        <button
          type="button"
          disabled={isProcessing}
          onClick={() => fileInputRef.current?.click()}
          className="mt-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-50"
        >
          <Camera className="w-5 h-5" />
          {isProcessing ? 'Fotoğraf İşleniyor...' : 'Kamerayı Aç'}
        </button>
      </div>
    </div>
  );
}
