import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import {
  X,
  Heart,
  ShoppingBag,
  MessageCircle,
  Star,
  Check,
  Share2,
  Plus,
  Minus,
  Truck,
  ShieldCheck,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Home
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductQuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    isInWishlist,
    toggleWishlist,
    addToCart,
    getCartItemQty,
    formatPrice,
    addToast,
    addRecentlyViewed,
    setActiveTab
  } = useStore();

  const handleReturnToHome = () => {
    setQuickViewProduct(null);
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [quantity, setQuantity] = useState<number>(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (quickViewProduct) {
      addRecentlyViewed(quickViewProduct);
    }
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const inWishlist = isInWishlist(product.id);
  const qtyInCart = getCartItemQty(product.id);
  const images = [product.image, ...(product.additionalImages || [])];
  const activeImage = images[selectedImageIndex] || product.image;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 30 && images.length > 1) {
      if (diff > 0) {
        setSelectedImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      } else {
        setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      }
    }
    setTouchStartX(null);
  };

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleWhatsAppBuy = () => {
    let msg = `Hola SanduCompra Multitienda, quisiera adquirir *${quantity} unidad(es)* de *${product.name}* (Precio: ${formatPrice(product.priceUYU * quantity)}).`;
    window.open(`https://wa.me/59898393406?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast('success', 'Enlace copiado', `Se copió el enlace de "${product.name}" al portapapeles.`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs transition-opacity"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 z-10 my-8"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Gallery Left Column */}
            <div className="p-6 bg-slate-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
              <div
                className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200 group/modalimg select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />

                {/* Left/Right Arrows for Modal */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg transition-all hover:scale-110 active:scale-95"
                      title="Foto anterior"
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setSelectedImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg transition-all hover:scale-110 active:scale-95"
                      title="Siguiente foto"
                      aria-label="Siguiente foto"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Image Counter Badge */}
                    <div className="absolute bottom-3 left-3 bg-slate-900/75 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs">
                      {selectedImageIndex + 1} / {images.length}
                    </div>
                  </>
                )}

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md transition-all ${
                    inWishlist ? 'bg-rose-500 text-white' : 'bg-white text-slate-700 hover:text-rose-500'
                  }`}
                  title={inWishlist ? 'Quitar de Favoritos' : 'Agregar a Favoritos'}
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        selectedImageIndex === idx ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200 opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Right Column */}
            <div className="p-6 flex flex-col justify-between space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="font-bold uppercase tracking-wider text-blue-600">{product.category}</span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400">({product.reviewsCount} opiniones)</span>
                  </div>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 leading-snug">{product.name}</h2>
                <p className="text-xs text-slate-500 mt-0.5">Marca: <strong>{product.brand}</strong></p>

                {/* Price */}
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-black text-slate-900">{formatPrice(product.priceUYU)}</span>
                  {product.originalPriceUYU && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(product.originalPriceUYU)}
                    </span>
                  )}
                  {product.discountPercent && (
                    <span className="bg-rose-100 text-rose-700 font-bold text-xs px-2 py-0.5 rounded-md">
                      -{product.discountPercent}%
                    </span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="mt-2 text-xs">
                  {isOutOfStock ? (
                    <span className="text-rose-600 font-bold flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> Sin stock disponible
                    </span>
                  ) : isLowStock ? (
                    <span className="text-amber-600 font-bold flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 animate-pulse" /> ¡Últimas {product.stock} unidades!
                    </span>
                  ) : (
                    <span className="text-emerald-600 font-bold flex items-center gap-1">
                      <Check className="w-4 h-4" /> En Stock ({product.stock} unidades)
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                  {product.description}
                </p>

                {/* Specs Table */}
                {product.specs && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                      Especificaciones
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <span className="text-slate-400 block text-[10px]">{key}</span>
                          <span className="font-bold text-slate-800">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Purchase Controls */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Cantidad:</span>
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 text-xs"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 text-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className="py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{qtyInCart > 0 ? '+ Agregar' : 'Agregar al Carrito'}</span>
                  </button>

                  <button
                    onClick={handleWhatsAppBuy}
                    disabled={isOutOfStock}
                    className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Comprar WhatsApp</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-blue-600" /> Envíos a todo Uruguay
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleShare}
                      className="flex items-center gap-1 text-slate-600 hover:text-blue-600 font-bold transition-colors"
                      title="Compartir enlace del artículo"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Compartir
                    </button>
                    <button
                      onClick={handleReturnToHome}
                      className="flex items-center gap-1.5 text-blue-700 bg-blue-50 hover:bg-blue-100 font-extrabold px-2.5 py-1 rounded-lg transition-all active:scale-95 shadow-2xs"
                      title="Volver al inicio de la página"
                    >
                      <ArrowUp className="w-3.5 h-3.5" /> Volver al Inicio
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
