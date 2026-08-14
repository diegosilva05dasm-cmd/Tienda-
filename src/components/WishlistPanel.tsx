import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Heart,
  ShoppingBag,
  Trash2,
  CheckSquare,
  Square,
  ArrowRight,
  Share2,
  Eye,
  MessageCircle,
  Grid,
  List,
  Sparkles,
  AlertCircle,
  Plus,
  Minus,
  Check,
  X,
  XCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WishlistPanelProps {
  isDrawer?: boolean;
}

export const WishlistPanel: React.FC<WishlistPanelProps> = ({ isDrawer = false }) => {
  const {
    wishlist,
    products,
    removeFromWishlist,
    updateWishlistQty,
    toggleWishlistSelect,
    selectAllWishlist,
    clearWishlist,
    moveSelectedWishlistToCart,
    moveAllWishlistToCart,
    addToCart,
    getCartItemQty,
    formatPrice,
    setQuickViewProduct,
    addToast,
    setIsWishlistOpen,
    setIsCartOpen,
    setActiveTab
  } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Map wishlist items with product data
  const wishlistItemsWithProducts = wishlist
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return { item, product };
    })
    .filter((entry): entry is { item: typeof wishlist[0]; product: NonNullable<typeof entry.product> } => entry.product !== undefined);

  const selectedCount = wishlist.filter((i) => i.selected).length;
  const isAllSelected = wishlist.length > 0 && selectedCount === wishlist.length;

  const handleShareProduct = (productName: string) => {
    navigator.clipboard.writeText(window.location.href);
    addToast('success', 'Enlace copiado', `Se copió el enlace de "${productName}" al portapapeles.`);
  };

  const handleSingleWhatsAppBuy = (productName: string, priceUYU: number, qty: number) => {
    let msg = `Hola SanduCompra Multitienda, quisiera comprar *${qty} unidad(es)* de mi Lista de Favoritos:\n\n*${productName}*\nTotal: ${formatPrice(priceUYU * qty)}.`;
    window.open(`https://wa.me/59898393406?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (wishlistItemsWithProducts.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center max-w-2xl mx-auto my-8 shadow-xs">
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
          <Heart className="w-10 h-10 fill-current" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Tu Lista de Favoritos está vacía</h2>
        <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
          Guarda los productos que más te gusten haciendo clic en el ícono del corazón. Podrás agregarlos al carrito o comprarlos por WhatsApp en cualquier momento.
        </p>
        <button
          onClick={() => {
            setActiveTab('home');
            if (isDrawer) setIsWishlistOpen(false);
          }}
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition-all shadow-md"
        >
          Explorar Productos
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner & Controls */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-rose-500/20 text-rose-300 border border-rose-500/30 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <Heart className="w-3.5 h-3.5 fill-current text-rose-400" />
              <span>Sincronizado en tiempo real</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Mis Favoritos (Wishlist)</h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Tienes <strong className="text-amber-400">{wishlistItemsWithProducts.length} productos</strong> guardados en tu lista personal.
            </p>
          </div>

          {/* Action Batch Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={moveSelectedWishlistToCart}
              disabled={selectedCount === 0}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition-all ${
                selectedCount > 0
                  ? 'bg-blue-600 hover:bg-blue-500 text-white active:scale-95'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Mover Seleccionados ({selectedCount}) al Carrito</span>
            </button>

            <button
              onClick={moveAllWishlistToCart}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black hover:from-amber-300 hover:to-amber-400 rounded-xl text-xs flex items-center gap-2 shadow-xs transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Mover TODOS al Carrito</span>
            </button>

            <button
              onClick={() => setShowClearConfirm(true)}
              className="px-3 py-2.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition-all"
              title="Vaciar toda la lista"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal for Clearing Wishlist */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl text-center border border-slate-200"
            >
              <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">¿Vaciar Lista de Favoritos?</h3>
              <p className="text-slate-500 text-xs sm:text-sm mb-6">
                Esta acción eliminará todos los {wishlist.length} productos guardados. Esta operación no se puede deshacer.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    clearWishlist();
                    setShowClearConfirm(false);
                  }}
                  className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
                >
                  Sí, Vaciar Todo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sub-Header Toolbar: Select All & View Mode Switcher */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => selectAllWishlist(!isAllSelected)}
            className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900"
          >
            {isAllSelected ? (
              <CheckSquare className="w-5 h-5 text-blue-600" />
            ) : (
              <Square className="w-5 h-5 text-slate-400" />
            )}
            <span>
              {isAllSelected ? 'Desmarcar todos' : 'Seleccionar todos los favoritos'} ({selectedCount}/{wishlist.length})
            </span>
          </button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
              viewMode === 'grid' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="Vista en Cuadrícula"
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Cuadrícula</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
              viewMode === 'list' ? 'bg-white text-blue-600 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="Vista en Lista"
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">Lista</span>
          </button>
        </div>
      </div>

      {/* Grid or List Layout */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItemsWithProducts.map(({ item, product }) => {
            const qtyInCart = getCartItemQty(product.id);
            const isOutOfStock = product.stock <= 0;

            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`bg-white rounded-2xl border ${
                  item.selected ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'
                } overflow-hidden shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between relative`}
              >
                {/* Selection Checkbox & Quick Actions */}
                <div className="p-4 flex items-start gap-3">
                  <button
                    onClick={() => toggleWishlistSelect(product.id)}
                    className="mt-1 text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    {item.selected ? (
                      <CheckSquare className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>

                  {/* Thumbnail */}
                  <img
                    src={product.image}
                    alt={product.name}
                    onClick={() => setQuickViewProduct(product)}
                    className="w-20 h-20 rounded-xl object-cover bg-slate-50 cursor-pointer border border-slate-100"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-blue-600 block">
                      {product.category}
                    </span>
                    <h3
                      onClick={() => setQuickViewProduct(product)}
                      className="font-bold text-slate-900 text-sm truncate hover:text-blue-600 cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    {/* Price & Stock */}
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-base font-black text-slate-900">
                        {formatPrice(product.priceUYU)}
                      </span>
                      {product.discountPercent && (
                        <span className="text-[10px] bg-rose-100 text-rose-700 font-bold px-1.5 py-0.2 rounded-xs">
                          -{product.discountPercent}%
                        </span>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div className="mt-1">
                      {isOutOfStock ? (
                        <span className="text-[11px] text-rose-600 font-bold">Agotado</span>
                      ) : (
                        <span className="text-[11px] text-emerald-600 font-semibold">
                          Disponible ({product.stock} unid.)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors"
                    title="Eliminar de favoritos"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* In Cart Indicator */}
                {qtyInCart > 0 && (
                  <div className="px-4 py-1.5 bg-blue-50 text-blue-800 text-xs font-extrabold border-y border-blue-100 flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-blue-600" /> En el carrito
                    </span>
                    <span className="bg-blue-600 text-white px-2 py-0.2 rounded-full text-[10px]">
                      {qtyInCart} unidades
                    </span>
                  </div>
                )}

                {/* Wishlist Controls & Buttons */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 space-y-3">
                  
                  {/* Quantity Selector Before Adding */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Cantidad a agregar:</span>
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                      <button
                        onClick={() => updateWishlistQty(product.id, item.quantity - 1)}
                        className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 py-1 font-bold text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateWishlistQty(product.id, item.quantity + 1)}
                        className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* 5 Requested Buttons */}
                  <div className="space-y-2">
                    {/* 1. Agregar al carrito */}
                    <button
                      onClick={() => addToCart(product, item.quantity)}
                      disabled={isOutOfStock}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs ${
                        isOutOfStock
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{qtyInCart > 0 ? '+ Agregar más al Carrito' : 'Agregar al Carrito'}</span>
                    </button>

                    <div className="grid grid-cols-3 gap-1.5">
                      {/* 2. Comprar por WhatsApp */}
                      <button
                        onClick={() => handleSingleWhatsAppBuy(product.name, product.priceUYU, item.quantity)}
                        className="py-1.5 px-2 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 truncate"
                        title="Comprar directo por WhatsApp"
                      >
                        <MessageCircle className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                        <span className="truncate">WhatsApp</span>
                      </button>

                      {/* 3. Ver detalles */}
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="py-1.5 px-2 bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 truncate"
                        title="Ver detalles completos"
                      >
                        <Eye className="w-3 h-3" />
                        <span className="truncate">Detalles</span>
                      </button>

                      {/* 4. Compartir */}
                      <button
                        onClick={() => handleShareProduct(product.name)}
                        className="py-1.5 px-2 bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 truncate"
                        title="Compartir favorito"
                      >
                        <Share2 className="w-3 h-3" />
                        <span className="truncate">Compartir</span>
                      </button>
                    </div>

                    {/* 5. Eliminar de favoritos */}
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="w-full py-1.5 text-[11px] text-rose-600 font-bold hover:underline flex items-center justify-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> Quitar de mis favoritos
                    </button>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* List Mode View */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100 shadow-2xs">
          {wishlistItemsWithProducts.map(({ item, product }) => {
            const qtyInCart = getCartItemQty(product.id);
            const isOutOfStock = product.stock <= 0;

            return (
              <div
                key={product.id}
                className={`p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors ${
                  item.selected ? 'bg-blue-50/20' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => toggleWishlistSelect(product.id)}
                    className="text-slate-400 hover:text-blue-600"
                  >
                    {item.selected ? (
                      <CheckSquare className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>

                  <img
                    src={product.image}
                    alt={product.name}
                    onClick={() => setQuickViewProduct(product)}
                    className="w-16 h-16 rounded-xl object-cover bg-slate-50 cursor-pointer border border-slate-100 shrink-0"
                  />

                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] uppercase font-bold text-blue-600 block">
                      {product.category}
                    </span>
                    <h3
                      onClick={() => setQuickViewProduct(product)}
                      className="font-bold text-slate-900 text-sm truncate hover:text-blue-600 cursor-pointer"
                    >
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-xs">
                      <span className="font-black text-slate-900">{formatPrice(product.priceUYU)}</span>
                      {qtyInCart > 0 && (
                        <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                          En carrito ({qtyInCart})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity + Buttons Row */}
                <div className="flex flex-wrap items-center gap-3 justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                  {/* Quantity */}
                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-white">
                    <button
                      onClick={() => updateWishlistQty(product.id, item.quantity - 1)}
                      className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2.5 py-1 text-xs font-bold text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => updateWishlistQty(product.id, item.quantity + 1)}
                      className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => addToCart(product, item.quantity)}
                    disabled={isOutOfStock}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Agregar</span>
                  </button>

                  <button
                    onClick={() => handleSingleWhatsAppBuy(product.name, product.priceUYU, item.quantity)}
                    className="px-3 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 font-bold rounded-xl text-xs flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={() => setQuickViewProduct(product)}
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                    title="Ver detalles"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleShareProduct(product.name)}
                    className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-slate-100"
                    title="Compartir"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    title="Eliminar de favoritos"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
