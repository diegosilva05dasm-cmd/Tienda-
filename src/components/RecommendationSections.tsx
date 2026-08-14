import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Flame, Star, Sparkles, Clock, History, ArrowRight } from 'lucide-react';

export const RecommendationSections: React.FC = () => {
  const { products, recentlyViewed, getRecommendedProducts, setActiveTab } = useStore();

  const flashDeals = products.filter((p) => p.isFlashDeal);
  const bestSellers = products.filter((p) => p.isBestSeller);
  const recommended = getRecommendedProducts();

  // Flash deals timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-12 my-12">
      {/* 1. Ofertas del Día (Flash Deals) */}
      {flashDeals.length > 0 && (
        <section className="bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 rounded-3xl p-6 sm:p-8 shadow-lg text-slate-950">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-950 text-amber-400 rounded-2xl flex items-center justify-center shadow-md">
                <Flame className="w-6 h-6 fill-current animate-pulse" />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Ofertas del Día</h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-900/80">
                  Descuentos exclusivos por tiempo limitado
                </p>
              </div>
            </div>

            {/* Countdown Timer Badge */}
            <div className="flex items-center gap-2 bg-slate-950 text-white px-4 py-2 rounded-2xl shadow-md border border-amber-400/30">
              <Clock className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-slate-300 mr-1">Termina en:</span>
              <div className="flex items-center gap-1 font-mono font-black text-amber-400 text-sm">
                <span>{String(timeLeft.hours).padStart(2, '0')}h</span>:
                <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>:
                <span>{String(timeLeft.seconds).padStart(2, '0')}s</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashDeals.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 2. Productos Recomendados para Ti */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Recomendados para Ti</h2>
              <p className="text-xs text-slate-500">Sugerencias basadas en tus categorías de preferencia</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recommended.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. Productos Más Vendidos */}
      {bestSellers.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Los Más Vendidos</h2>
                <p className="text-xs text-slate-500">Los favoritos elegidos por los clientes de SanduCompra</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {bestSellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Últimos Productos Vistos */}
      {recentlyViewed.length > 0 && (
        <section className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-slate-200 text-slate-700 rounded-lg flex items-center justify-center">
              <History className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Últimos Productos Vistos</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recentlyViewed.map((product) => (
              <ProductCard key={`recent-${product.id}`} product={product} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
