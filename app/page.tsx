import Link from 'next/link';
import { Camera, CheckCircle, MessageSquare, Wrench, ArrowRight, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-800 bg-slate-900/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-600/30">
            <Wrench className="w-6 h-6" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            OtoOnay<span className="text-blue-500">.SaaS</span>
          </span>
        </div>

        <Link
          href="/dukkan"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-all shadow-md shadow-blue-600/20"
        >
          Usta Paneline Git
        </Link>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 py-16 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-medium">
          <ShieldCheck className="w-4 h-4" />
          2-6 Liftli Bağımsız Oto Tamirhaneleri İçin Micro-SaaS
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
          15 Saniyede Hasar Fotoğrafı Çek, <br />
          <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            WhatsApp ile 1-Tık Onay Al
          </span>
        </h1>

        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
          Müşterileriniz artık telefonla onay vermekte kararsız kalmayacak. Cep telefonunuzdan arızalı parçanın fotoğrafını çekin, üzerine ok çizin ve WhatsApp’tan gönderin.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/dukkan/yeni-kayit"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-xl shadow-blue-600/30 transition-all text-base active:scale-95"
          >
            <Camera className="w-5 h-5" />
            Hemen Hasar Fotoğrafı Çek
          </Link>
          <Link
            href="/dukkan"
            className="w-full sm:w-auto px-6 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold rounded-xl flex items-center justify-center gap-2 transition-all text-base"
          >
            Dükkan Paneli
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 text-left">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">1. Fotoğraf Çek & Çiz</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Arızalı fren balatası veya sızdıran borunun fotoğrafını çekin, parmağınızla üzerine kırmızı ok çizin.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-green-600/20 text-green-400 flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">2. WhatsApp'tan Gönder</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tek tıkla WhatsApp deep-link üretin. Müşteriniz şifresiz magic-link ile fotoğrafı inceleşin.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">3. Anında Sesli Bildirim</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Müşteriniz butona dokunduğu an ekranınıza yeşil rozet ve onay sesi düşsün. Parçayı hemen sipariş edin.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-500">
        © 2026 OtoOnay SaaS - Digital Vehicle Inspection Micro-SaaS. Tüm hakları saklıdır.
      </footer>
    </div>
  );
}
