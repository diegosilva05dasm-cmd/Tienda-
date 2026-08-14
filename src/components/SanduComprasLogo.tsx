import React from 'react';
import logoImg from '../assets/images/sanducompra.jpg';

interface LogoProps {
  variant?: 'full' | 'icon' | 'badge';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showSubtitle?: boolean;
}

export const SanduComprasLogo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  showSubtitle = true,
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20',
  };

  const imgSize = sizeClasses[size] || 'h-10';

  if (variant === 'icon') {
    return (
      <div className={`relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs p-1 ${className}`}>
        <img
          src={logoImg}
          alt="SanduCompras Icono"
          className={`${imgSize} w-auto object-contain rounded-lg`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0 overflow-hidden rounded-xl bg-white border border-slate-200 shadow-sm p-1 transition-transform group-hover:scale-105">
        <img
          src={logoImg}
          alt="SanduCompras Logo"
          className={`${imgSize} w-auto object-contain rounded-lg`}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center tracking-tight font-black text-slate-900 text-xl leading-none">
          <span className="text-[#0F2C59]">SANDU</span>
          <span className="text-[#D90429]">COMPRAS</span>
        </div>
        {showSubtitle && (
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-1 h-1 rounded-full bg-[#D90429]"></span>
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#0F2C59]">
              TU TIENDA ONLINE
            </span>
            <span className="w-1 h-1 rounded-full bg-[#D90429]"></span>
          </div>
        )}
      </div>
    </div>
  );
};
