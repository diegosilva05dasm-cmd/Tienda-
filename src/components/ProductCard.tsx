import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import {
  Heart,
  ShoppingBag,
  Eye,
  Star,
  Check,
  Plus,
  Minus,
  MessageCircle,
  Share2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ArrowUp
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const {
    isInWishlist,
    toggleWishlist,
    addToCart,
    getCartItemQty,
    formatPrice,
    setQuickViewProduct,
    addToast,
    currency,
    setActiveTab
  } = useStore();

  const [quantity, setQuantity] = useState<number>(1);
  const [currentImgIdx, setCurrentImgIdx] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const inWishlist = isInWishlist(product.id);
  const qtyInCart = getCartItemQty(product.id);
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock <= 0;

  const images = [product.image, ...(product.additionalImages || [])];
  const activeImage = images[currentImgIdx] || product.image;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 30 && images.length > 1) {
      if (diff > 0) {
        // Swipe left -> next photo
        setCurrentImgIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      } else {
        // Swipe right -> prev photo
        setCurrentImgIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      }
    }
    setTouchStartX(null);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleWhatsAppBuy = () => {
    let msg = `Hola SanduCompra Multitienda, quisiera comprar *${quantity} unidad(es)* de *${product.name}* (Precio: ${formatPrice(product.priceUYU * quantity)}).`;
    msg += `\n¿Tienen disponibilidad y envío inmediato?`;
    window.open(`https://wa.me/59898393406?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    addToast('success', 'Enlace copiado', `Se copió el enlace de "${product.name}" al portapapeles.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl transition-all flex flex-col group relative"
    >
      {/* Top Badges & Image Container */}
      <div
        className="relative aspect-square overflow-hidden bg-slate-50 cursor-pointer group/img select-none"
        onClick={() => setQuickViewProduct(product)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={activeImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Left/Right Photo Carousel Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md transition-all opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 focus:opacity-100 z-10 hover:scale-110 active:scale-95"
              title="Foto anterior"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md transition-all opacity-80 sm:opacity-0 sm:group-hover/img:opacity-100 focus:opacity-100 z-10 hover:scale-110 active:scale-95"
              title="Siguiente foto"
              aria-label="Siguiente foto"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Photo Indicator Dots (Clickable) */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 bg-slate-900/70 backdrop-blur-xs px-2.5 py-1 rounded-full pointer-events-auto shadow-xs">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImgIdx(idx);
                  }}
                  className={`block rounded-full transition-all focus:outline-hidden ${
                    currentImgIdx === idx
                      ? 'w-3 h-1.5 bg-white'
                      : 'w-1.5 h-1.5 bg-white/60 hover:bg-white'
                  }`}
                  title={`Ver foto ${idx + 1}`}
                  aria-label={`Ver foto ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Wishlist Floating Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md transition-all z-10 ${
            inWishlist
              ? 'bg-rose-500 text-white scale-110 shadow-rose-500/30'
              : 'bg-white/90 backdrop-blur-xs text-slate-600 hover:text-rose-500 hover:bg-white'
          }`}
          title={inWishlist ? 'Quitar de Favoritos' : 'Agregar a Favoritos'}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="absolute top-3 left-3 p-2 rounded-full bg-white/80 backdrop-blur-xs text-slate-600 hover:text-blue-600 hover:bg-white shadow-xs transition-all z-10"
          title="Compartir producto"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>

        {/* Quick View Overlay Button */}
        <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="bg-slate-900/90 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg backdrop-blur-xs">
            <Eye className="w-3.5 h-3.5" /> Vista Rápida
          </span>
        </div>

        {/* Bottom Image Badges: Discount / Bestseller */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {product.discountPercent && (
            <span className="bg-rose-600 text-white text-[11px] font-black px-2 py-0.5 rounded-md shadow-xs">
              -{product.discountPercent}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-amber-400 text-slate-950 text-[11px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
              ★ Más Vendido
            </span>
          )}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Mini Image Thumbnails on Home Page Cards */}
          {images.length > 1 && (
            <div className="flex items-center gap-1.5 mb-2.5 overflow-x-auto pb-1 scrollbar-none">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImgIdx(idx);
                  }}
                  className={`relative w-8 h-8 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    currentImgIdx === idx
                      ? 'border-blue-600 ring-2 ring-blue-600/30 scale-105 shadow-2xs'
                      : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-400'
                  }`}
                  title={`Ver foto ${idx + 1}`}
                  aria-label={`Ver foto ${idx + 1}`}
                >
                  <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold text-blue-600 uppercase tracking-wider text-[10px]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => setQuickViewProduct(product)}
            className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer"
          >
            {product.name}
          </h3>

          {/* Stock Status Badge */}
          <div className="mt-2 flex items-center gap-1.5 text-xs font-medium">
            {isOutOfStock ? (
              <span className="text-rose-600 font-bold flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Sin stock
              </span>
            ) : isLowStock ? (
              <span className="text-amber-600 font-bold flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
                <AlertCircle className="w-3.5 h-3.5 animate-pulse" /> ¡Últimas {product.stock} unidades!
              </span>
            ) : (
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> En Stock ({product.stock} disponibles)
              </span>
            )}

            {/* In Cart Indicator */}
            {qtyInCart > 0 && (
              <span className="ml-auto bg-blue-50 text-blue-700 font-extrabold text-[10px] px-2 py-0.5 rounded-full border border-blue-200">
                En carrito: {qtyInCart}
              </span>
            )}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-baseline gap-2">
            <span className="text-lg sm:text-xl font-black text-slate-900">
              {formatPrice(product.priceUYU)}
            </span>
            {product.originalPriceUYU && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatPrice(product.originalPriceUYU)}
              </span>
            )}
          </div>

          {/* Card Quantity Selector */}
          {!isOutOfStock && (
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs text-slate-500 font-semibold">Cant:</span>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2 py-1 text-slate-600 hover:bg-slate-200 text-xs transition-colors"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-2.5 py-1 text-xs font-bold text-slate-800 min-w-[28px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-2 py-1 text-slate-600 hover:bg-slate-200 text-xs transition-colors"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`w-full py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs ${
                isOutOfStock
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 hover:bg-slate-800 text-white active:scale-95'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{qtyInCart > 0 ? '+ Agregar' : 'Al Carrito'}</span>
            </button>

            <button
              onClick={handleWhatsAppBuy}
              disabled={isOutOfStock}
              className={`w-full py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                isOutOfStock
                  ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100 hover:border-emerald-400 active:scale-95'
              }`}
              title="Pedir directo por WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
              <span>WhatsApp</span>
            </button>
          </div>

          {/* Volver al inicio Link */}
          <div className="pt-2 text-center border-t border-slate-100 flex justify-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-[11px] font-bold text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center gap-1 py-0.5 hover:underline"
              title="Volver al inicio de la página"
            >
              <ArrowUp className="w-3 h-3 text-blue-600" /> Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
