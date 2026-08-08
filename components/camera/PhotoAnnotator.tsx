'use client';

import React, { useRef, useState, useEffect } from 'react';
import { drawArrow, drawCircle, DrawTool, Point } from '@/lib/utils/canvas-helpers';
import { ArrowUpRight, Circle, RotateCcw, Check, Trash2 } from 'lucide-react';

interface PhotoAnnotatorProps {
  imageSrc: string;
  onSave: (annotatedBlob: Blob) => void;
  onCancel: () => void;
}

export default function PhotoAnnotator({ imageSrc, onSave, onCancel }: PhotoAnnotatorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTool, setActiveTool] = useState<DrawTool>('arrow');
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<Point | null>(null);

  // Store history of drawn shapes for Undo feature
  const [history, setHistory] = useState<ImageData[]>([]);
  const [baseImage, setBaseImage] = useState<HTMLImageElement | null>(null);

  // Load image onto Canvas on mount
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setBaseImage(img);
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size to match image aspect ratio (max 800px display width)
      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      // Save initial clean state to history
      const initialState = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setHistory([initialState]);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  const getCanvasPoint = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX = 0;
    let clientY = 0;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const handleStart = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const pt = getCanvasPoint(e);
    setStartPoint(pt);
    setIsDrawing(true);
  };

  const handleMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPoint) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || history.length === 0) return;

    // Restore last state before previewing live shape
    ctx.putImageData(history[history.length - 1], 0, 0);

    const currentPoint = getCanvasPoint(e);

    if (activeTool === 'arrow') {
      drawArrow(ctx, startPoint, currentPoint, '#ef4444', Math.max(6, canvas.width / 150));
    } else if (activeTool === 'circle') {
      drawCircle(ctx, startPoint, currentPoint, '#ef4444', Math.max(6, canvas.width / 150));
    }
  };

  const handleEnd = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setStartPoint(null);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Push new state to history
    const newState = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev, newState]);
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const newHistory = [...history];
    newHistory.pop(); // Remove current state
    const previousState = newHistory[newHistory.length - 1];

    ctx.putImageData(previousState, 0, 0);
    setHistory(newHistory);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob(
      (blob) => {
        if (blob) onSave(blob);
      },
      'image/jpeg',
      0.85
    );
  };

  return (
    <div className="flex flex-col items-center w-full max-w-xl mx-auto bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-4 gap-4">
      <div className="text-center">
        <h3 className="text-md font-semibold text-white">Hasarlı Bölgeyi İşaretle</h3>
        <p className="text-xs text-slate-400">Ok veya Daire seçip fotoğraf üzerinde sürükleyin</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-lg border border-slate-700">
        <button
          type="button"
          onClick={() => setActiveTool('arrow')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            activeTool === 'arrow'
              ? 'bg-red-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-700'
          }`}
        >
          <ArrowUpRight className="w-4 h-4" />
          Kırmızı Ok
        </button>

        <button
          type="button"
          onClick={() => setActiveTool('circle')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            activeTool === 'circle'
              ? 'bg-red-600 text-white shadow-md'
              : 'text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Circle className="w-4 h-4" />
          Halka / Daire
        </button>

        <div className="w-px h-5 bg-slate-700 mx-1" />

        <button
          type="button"
          disabled={history.length <= 1}
          onClick={handleUndo}
          className="p-1.5 text-slate-300 hover:bg-slate-700 disabled:opacity-30 rounded-md transition-colors"
          title="Geri Al"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Canvas Canvas Container */}
      <div className="relative w-full max-h-[60vh] flex items-center justify-center bg-black/40 rounded-lg overflow-hidden border border-slate-800">
        <canvas
          ref={canvasRef}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
          className="w-full h-auto max-h-[60vh] object-contain touch-none cursor-crosshair"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between w-full gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          Vazgeç
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-lg shadow-green-600/30 transition-all active:scale-95"
        >
          <Check className="w-4 h-4" />
          Çizimi Kaydet & Devam Et
        </button>
      </div>
    </div>
  );
}
