import React from 'react';
import { ArrowUp, Heart, ShieldCheck, Truck, MessageCircle, CreditCard, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 mt-16 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Mission */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-amber-500 flex items-center justify-center text-white font-black text-sm">
                DyM
              </div>
              <span className="text-lg font-black text-white">DyM Multitienda</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Tu tienda online de confianza en Uruguay. Catálogo completo con las mejores marcas, sistema avanzado de Favoritos, envíos a todo el país y atención directa por WhatsApp.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs pt-1">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: 099 123 456 (Montevideo, UY)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Atención al Cliente</h4>
            <ul className="space-y-1.5">
              <li><a href="#shipping" className="hover:text-white transition-colors">Cálculo de Envíos en Uruguay</a></li>
              <li><a href="#favs" className="hover:text-white transition-colors">Sistema de Lista de Deseos</a></li>
              <li><a href="#payment" className="hover:text-white transition-colors">Medios de Pago Aceptados</a></li>
              <li><a href="#guarantee" className="hover:text-white transition-colors">Garantía y Devoluciones</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
            </ul>
          </div>

          {/* Uruguay Shipping & Coverage */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Envíos a Todo Uruguay</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Entregas rápidas en Montevideo, Canelones, Maldonado, Rocha, Colonia, Salto, Paysandú y resto del interior a través de DAC, UES y Cadetería Privada.
            </p>
            <div className="flex items-center gap-2 text-amber-400 font-extrabold pt-1">
              <Truck className="w-4 h-4" />
              <span>Envío gratis desde $2.000 UYU</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Medios de Pago Integrados</h4>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold text-slate-300">
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">Mercado Pago</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">BROU</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">Prex</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">MiDinero</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">Visa</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">Mastercard</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">OCA</span>
              <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded-md">Lider</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-slate-500 pt-1">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Conexión cifrada SSL 256-bit</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500">
            © 2026 <strong>DyM Multitienda</strong>. Todos los derechos reservados. Desarrollado para e-commerce de nivel empresarial en Uruguay.
          </p>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs font-bold flex items-center gap-2 transition-all shadow-xs"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Volver arriba</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
