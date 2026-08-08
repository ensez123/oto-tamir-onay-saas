import React from 'react';
import { Wrench, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-sm w-full shadow-2xl space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-600/30">
            <Wrench className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold text-white">Usta Girişi</h1>
          <p className="text-xs text-slate-400">Dükkan hesabınıza giriş yapın</p>
        </div>

        <form className="space-y-4" action="/dukkan">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">E-Posta Adresi</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="usta@tamirhane.com"
                defaultValue="ozcan@tamirhane.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all active:scale-95"
          >
            Hızlı Giriş Yap
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center">
          <Link href="/dukkan" className="text-xs text-slate-400 hover:text-blue-400 underline">
            Giriş Yapmadan Paneli İncele (Demo)
          </Link>
        </div>
      </div>
    </div>
  );
}
