'use client';

import React, { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Bell, CheckCircle2 } from 'lucide-react';

export default function RealtimeNotification() {
  const [notification, setNotification] = useState<{ plate: string; status: string } | null>(null);

  useEffect(() => {
    const supabase = createClient();

    // Subscribe to tickets table updates
    const channel = supabase
      .channel('ticket_status_changes')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'tickets',
        },
        (payload) => {
          const newTicket = payload.new;
          if (newTicket && (newTicket.status === 'approved' || newTicket.status === 'partially_approved')) {
            setNotification({
              plate: newTicket.plate_number,
              status: newTicket.status === 'approved' ? 'Tam Onaylandı' : 'Kısmi Onaylandı',
            });

            // Play notification sound if web audio allowed
            try {
              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
              const osc = audioCtx.createOscillator();
              const gain = audioCtx.createGain();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
              gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
              osc.connect(gain);
              gain.connect(audioCtx.destination);
              osc.start();
              osc.stop(audioCtx.currentTime + 0.4);
            } catch (e) {
              console.log('Audio playback prevented or unsupported');
            }

            // Auto dismiss notification after 6 seconds
            setTimeout(() => {
              setNotification(null);
            }, 6000);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  if (!notification) return null;

  return (
    <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-xl shadow-2xl border border-green-400 flex items-center gap-3 animate-slide-in pulse-success">
      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
        <CheckCircle2 className="w-6 h-6 text-white" />
      </div>
      <div>
        <div className="text-xs text-green-100 font-medium">MÜŞTERİ ONAYI GELDİ!</div>
        <div className="text-sm font-bold">
          {notification.plate} - {notification.status}
        </div>
      </div>
    </div>
  );
}
