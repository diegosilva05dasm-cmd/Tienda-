import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { URUGUAY_DEPARTMENTS } from '../data/products';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  Tag,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Check,
  AlertCircle,
  MapPin,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQty,
    clearCart,
    cartSubtotalUYU,
    formatPrice,
    selectedDepartment,
    setSelectedDepartment,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    shippingCostUYU,
    freeShippingThresholdUYU,
    cartDiscountUYU,
    cartFinalTotalUYU,
    generateWhatsAppMessage
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  if (!isCartOpen) return null;

  // Free shipping progress calculation
  const amountNeededForFreeShipping = Math.max(0, freeShippingThresholdUYU - cartSubtotalUYU);
  const freeShippingProgress = Math.min(100, (cartSubtotalUYU / freeShippingThresholdUYU) * 100);

  const handleCheckoutWhatsApp = () => {
    const encodedMsg = generateWhatsAppMessage(deliveryAddress);
    window.open(`https://wa.me/59898393406?text=${encodedMsg}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-black tracking-tight">Tu Carrito de Compras</h2>
                <span className="bg-amber-400 text-slate-950 text-xs font-extrabold px-2 py-0.5 rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)} items
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="bg-blue-50 border-b border-blue-100 p-3.5 text-xs">
              <div className="flex items-center justify-between font-bold text-blue-900 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-blue-600" />
                  {amountNeededForFreeShipping === 0 || appliedCoupon?.type === 'freeship'
                    ? '¡Felicidades! Tienes Envío GRATIS'
                    : `Faltan ${formatPrice(amountNeededForFreeShipping)} para Envío Gratis`}
                </span>
                <span className="text-blue-700 font-extrabold">{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Body Item List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-1">Tu carrito está vacío</h3>
                  <p className="text-slate-500 text-xs mb-4">
                    Agrega productos desde la tienda o desde tu lista de favoritos.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl"
                  >
                    Empezar a Comprar
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 rounded-lg object-cover bg-white border border-slate-200"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-xs truncate">{product.name}</h4>
                        <div className="text-xs font-black text-slate-900 mt-0.5">
                          {formatPrice(product.priceUYU)}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
                            <button
                              onClick={() => updateCartQty(product.id, quantity - 1)}
                              className="px-1.5 py-0.5 text-slate-600 hover:bg-slate-100 text-xs"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-slate-800">{quantity}</span>
                            <button
                              onClick={() => updateCartQty(product.id, quantity + 1)}
                              className="px-1.5 py-0.5 text-slate-600 hover:bg-slate-100 text-xs"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                            title="Eliminar del carrito"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right font-black text-slate-900 text-xs shrink-0">
                        {formatPrice(product.priceUYU * quantity)}
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={clearCart}
                    className="text-[11px] text-rose-600 font-bold hover:underline block ml-auto pt-1"
                  >
                    Vaciar Carrito
                  </button>
                </div>
              )}

              {/* Department & Shipping Calculator */}
              {cart.length > 0 && (
                <div className="border-t border-slate-200 pt-4 space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      Departamento de Envío (Uruguay):
                    </label>
                    <select
                      value={selectedDepartment.code}
                      onChange={(e) => {
                        const dept = URUGUAY_DEPARTMENTS.find((d) => d.code === e.target.value);
                        if (dept) setSelectedDepartment(dept);
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:border-blue-500"
                    >
                      {URUGUAY_DEPARTMENTS.map((d) => (
                        <option key={d.code} value={d.code}>
                          {d.name} (${d.costUYU} UYU - {d.estimatedDays})
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>Estimación de entrega: {selectedDepartment.estimatedDays}</span>
                    </div>
                  </div>

                  {/* Delivery Address Note Optional */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      Dirección de Entrega o Comentario (Opcional):
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: Av. 18 de Julio 1234, Ap 502"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Coupon Code Section */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1">
                      <Tag className="w-3.5 h-3.5 text-amber-500" /> Cupón de Descuento:
                    </label>
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between p-2 bg-amber-50 border border-amber-200 rounded-xl text-xs">
                        <div>
                          <span className="font-extrabold text-amber-900 block">{appliedCoupon.code}</span>
                          <span className="text-[10px] text-amber-700">{appliedCoupon.description}</span>
                        </div>
                        <button
                          onClick={removeCoupon}
                          className="p-1 text-amber-700 hover:text-rose-600 font-bold"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Ej: SANDU10 o ENVIOGRATIS"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono uppercase text-slate-900 outline-none focus:border-blue-500"
                        />
                        <button
                          onClick={() => {
                            if (couponCode) {
                              if (applyCoupon(couponCode)) setCouponCode('');
                            }
                          }}
                          className="px-3 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800"
                        >
                          Aplicar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Total & WhatsApp Order Button */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-900">{formatPrice(cartSubtotalUYU)}</span>
                  </div>

                  {cartDiscountUYU > 0 && (
                    <div className="flex justify-between text-rose-600 font-bold">
                      <span>Descuento Cupón ({appliedCoupon?.code})</span>
                      <span>-{formatPrice(cartDiscountUYU)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Costo de Envío ({selectedDepartment.name})</span>
                    <span className="font-bold text-slate-900">
                      {shippingCostUYU === 0 ? (
                        <span className="text-emerald-600 font-black">¡GRATIS!</span>
                      ) : (
                        formatPrice(shippingCostUYU)
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                    <span>TOTAL:</span>
                    <span className="text-blue-600">{formatPrice(cartFinalTotalUYU)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center gap-2.5 text-sm transition-all active:scale-98"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Pedir Pedido por WhatsApp</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
