import React from 'react';
import { useStore } from '../context/StoreContext';
import { SanduComprasLogo } from './SanduComprasLogo';
import { Truck, ShieldCheck, Heart, Award, Lock, Sparkles, ArrowRight, ShoppingBag } from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { setActiveTab, setIsWishlistOpen } = useStore();

  return (
    <div className="bg-gradient-to-br from-[#0F2C59] via-[#0B2144] to-[#132B68] text-white rounded-3xl p-6 sm:p-10 my-6 shadow-xl relative overflow-hidden border border-[#1E3A8A]/50">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D90429]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Content */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#D90429]/20 text-white border border-[#D90429]/40 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-xs">
            <Sparkles className="w-3.5 h-3.5 fill-current text-[#F59E0B]" />
            <span>SANDUCOMPRAS • Tu Tienda Online en Uruguay</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Todo lo que buscas en <span className="text-[#D90429] underline decoration-[#F59E0B] decoration-4 underline-offset-4">SanduCompras</span>
          </h1>

          <p className="text-slate-200 text-sm sm:text-base max-w-xl leading-relaxed font-medium">
            Catálogo multitienda con envíos a todo Uruguay. Agrega a tu carrito, gestiona tu lista de Favoritos y realiza pedidos directo por WhatsApp con atención inmediata.
          </p>

          {/* Hero Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                setActiveTab('wishlist');
                setIsWishlistOpen(true);
              }}
              className="px-6 py-3 bg-[#D90429] hover:bg-[#B80322] text-white font-extrabold rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#D90429]/25 hover:shadow-red-500/40 transition-all active:scale-95"
            >
              <Heart className="w-4 h-4 fill-current text-white" />
              <span>Ver Mis Favoritos</span>
            </button>

            <button
              onClick={() => setActiveTab('deals')}
              className="px-6 py-3 bg-[#F59E0B] hover:bg-amber-400 text-slate-950 font-extrabold rounded-2xl text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all active:scale-95"
            >
              <span>Ver Ofertas del Día</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Logo Highlight Card */}
        <div className="hidden md:flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl shrink-0 w-72 text-center">
          <div className="bg-white p-3 rounded-2xl shadow-lg border border-slate-100 mb-3 transform hover:scale-105 transition-transform">
            <SanduComprasLogo variant="full" size="lg" />
          </div>
          <div className="w-full pt-3 border-t border-white/15 text-xs text-slate-200 space-y-1">
            <p className="font-extrabold text-white text-sm">www.sanducompras.com</p>
            <p className="text-[11px] text-amber-300 font-semibold">Garantía • Calidad • Envíos Rápido</p>
          </div>
        </div>

      </div>

      {/* Key Features Banner Pills (From Logo Badges) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 mt-6 border-t border-white/15 text-xs text-slate-200 relative z-10">
        <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
          <ShieldCheck className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <div className="text-left">
            <span className="font-extrabold block text-white text-[11px]">CONFIANZA</span>
            <span className="text-[10px] text-slate-300">Respaldo total</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
          <Award className="w-5 h-5 text-[#D90429] shrink-0" />
          <div className="text-left">
            <span className="font-extrabold block text-white text-[11px]">CALIDAD</span>
            <span className="text-[10px] text-slate-300">Productos 100% originales</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
          <Truck className="w-5 h-5 text-blue-300 shrink-0" />
          <div className="text-left">
            <span className="font-extrabold block text-white text-[11px]">ENVÍOS RÁPIDOS</span>
            <span className="text-[10px] text-slate-300">Todo Uruguay</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 bg-white/10 backdrop-blur-xs p-2.5 rounded-xl border border-white/10">
          <Lock className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-left">
            <span className="font-extrabold block text-white text-[11px]">PAGOS SEGUROS</span>
            <span className="text-[10px] text-slate-300">WhatsApp / Tarjetas</span>
          </div>
        </div>
      </div>
    </div>
  );
};

