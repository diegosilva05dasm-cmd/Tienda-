import React, { useState, useEffect } from 'react';
import { ANNOUNCEMENTS } from '../data/products';
import { ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  if (!isVisible) return null;

  return (
    <div
      className="bg-[#0F2C59] text-[#F59E0B] text-xs sm:text-sm py-2 px-4 flex items-center justify-between border-b border-[#D90429]/30 shadow-inner relative z-50 transition-all"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <button
        onClick={() => setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}
        className="text-slate-300 hover:text-white p-1 transition-colors"
        aria-label="Anuncio anterior"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-2 font-bold text-center truncate px-2 text-white">
        <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0 animate-pulse" />
        <span className="truncate">{ANNOUNCEMENTS[index]}</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          className="text-slate-300 hover:text-white p-1 transition-colors"
          aria-label="Siguiente anuncio"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-300 hover:text-white p-1 ml-2 border-l border-[#D90429]/40"
          aria-label="Cerrar barra"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
