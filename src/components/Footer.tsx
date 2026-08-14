import React from 'react';
import { SanduComprasLogo } from './SanduComprasLogo';
import { ArrowUp, Heart, ShieldCheck, Truck, MessageCircle, Lock, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1E3F] text-slate-300 text-xs border-t border-[#1E3A8A]/40 mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Mission */}
          <div className="space-y-3 md:col-span-1">
            <div className="bg-white p-2.5 rounded-2xl inline-block shadow-md border border-slate-100">
              <SanduComprasLogo variant="full" size="md" />
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              Tu tienda online de confianza en Uruguay. Catálogo completo con las mejores marcas, sistema avanzado de Favoritos, envíos a todo el país y atención directa por WhatsApp.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs pt-1">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: 098 393 406 (Uruguay)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-white uppercase text-[11px] tracking-wider text-[#F59E0B]">Atención al Cliente</h4>
            <ul className="space-y-1.5 text-slate-300">
              <li><a href="#shipping" className="hover:text-white transition-colors">Cálculo de Envíos en Uruguay</a></li>
              <li><a href="#favs" className="hover:text-white transition-colors">Sistema de Lista de Deseos</a></li>
              <li><a href="#payment" className="hover:text-white transition-colors">Medios de Pago Aceptados</a></li>
              <li><a href="#guarantee" className="hover:text-white transition-colors">Garantía y Devoluciones</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>

          {/* Uruguay Shipping & Value Pillars */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-white uppercase text-[11px] tracking-wider text-[#D90429]">Garantía y Envíos</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Entregas rápidas en Montevideo, Canelones, Maldonado, Rocha, Colonia, Salto, Paysandú y todo el interior por DAC, UES y Cadetería.
            </p>
            <div className="space-y-1 pt-1">
              <div className="flex items-center gap-2 text-[#F59E0B] font-extrabold">
                <Truck className="w-4 h-4" />
                <span>Envío gratis desde $2.000 UYU</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Pagos Seguros y Confianza</span>
              </div>
            </div>
          </div>

          {/* Payment Methods & Website */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-white uppercase text-[11px] tracking-wider text-blue-300">Medios de Pago Integrados</h4>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-200">
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">Mercado Pago</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">BROU</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">Prex</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">MiDinero</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">Visa</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">Mastercard</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">OCA</span>
              <span className="bg-[#0F2C59] border border-blue-800/60 px-2 py-1 rounded-md">Lider</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-300 pt-1">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Conexión cifrada SSL 256-bit • www.sanducompras.com</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 border-t border-blue-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-400">
            © 2026 <strong className="text-white">SanduCompras</strong>. Todos los derechos reservados. www.sanducompras.com
          </p>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 bg-[#0F2C59] hover:bg-[#132B68] text-white rounded-xl border border-blue-800/60 text-xs font-bold flex items-center gap-2 transition-all shadow-xs"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Volver arriba</span>
          </button>
        </div>

      </div>
    </footer>
  );
};

