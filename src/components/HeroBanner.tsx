import React from 'react';
import { useStore } from '../context/StoreContext';
import { Truck, ShieldCheck, Heart, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { setActiveTab, setIsWishlistOpen } = useStore();

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 my-6 shadow-xl relative overflow-hidden border border-slate-800">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 fill-current text-amber-400" />
          <span>E-Commerce Multitienda #1 en Uruguay</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
          Siste<span className="text-blue-400">ma de Favoritos</span> y Compras por WhatsApp
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
          Guarda tus artículos preferidos, modifica cantidades y recíbelos en cualquier departamento de Uruguay. Envíos gratis desde $2.000 UYU.
        </p>

        {/* Hero Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => {
              setActiveTab('wishlist');
              setIsWishlistOpen(true);
            }}
            className="px-6 py-3 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-extrabold rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:shadow-rose-500/20 transition-all active:scale-95"
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>Ver Mis Favoritos</span>
          </button>

          <button
            onClick={() => setActiveTab('deals')}
            className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all active:scale-95"
          >
            <span>Ver Ofertas del Día</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Key Features Banner Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-800 text-xs text-slate-300">
          <div className="flex items-center gap-2.5 bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50">
            <Truck className="w-5 h-5 text-blue-400 shrink-0" />
            <span>Envíos Gratis a todo Uruguay en compras mayores a $2.000</span>
          </div>
          <div className="flex items-center gap-2.5 bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Garantía oficial y pagos 100% seguros</span>
          </div>
          <div className="flex items-center gap-2.5 bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/50">
            <MessageCircle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>Atención y asesoramiento personalizado por WhatsApp</span>
          </div>
        </div>
      </div>
    </div>
  );
};
