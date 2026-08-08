import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ViewTab } from '../types';
import {
  Heart,
  ShoppingBag,
  Search,
  Store,
  Menu,
  X,
  Flame,
  Star,
  DollarSign,
  Grid,
  Percent,
  MessageCircle,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const {
    wishlist,
    cart,
    cartTotalCount,
    cartSubtotalUYU,
    formatPrice,
    searchQuery,
    setSearchQuery,
    categories,
    activeCategory,
    setActiveCategory,
    activeTab,
    setActiveTab,
    setIsWishlistOpen,
    setIsCartOpen,
    selectedDepartment
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const wishlistCount = wishlist.length;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Upper Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTab('home');
                setActiveCategory('Todas');
                setSearchQuery('');
              }}
              className="flex items-center gap-2.5 group text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
                DyM
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors block leading-tight">
                  DyM <span className="text-blue-600">Multitienda</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">
                  Uruguay E-Commerce
                </span>
              </div>
            </button>
          </div>

          {/* Search Bar - Desktop & Tablet */}
          <div className="hidden md:flex flex-1 max-w-lg mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Buscar productos, marcas, categorías..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-900 placeholder-slate-400 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm font-medium"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Actions & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Favoritos / Wishlist Header Button */}
            <button
              onClick={() => {
                setActiveTab('wishlist');
                setIsWishlistOpen(true);
              }}
              className={`relative flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                activeTab === 'wishlist' || wishlistCount > 0
                  ? 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
              title="Mis Favoritos"
            >
              <div className="relative">
                <Heart
                  className={`w-5 h-5 transition-transform ${
                    wishlistCount > 0 ? 'fill-rose-500 text-rose-500 scale-110' : ''
                  }`}
                />
                <AnimatePresence>
                  {wishlistCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-2 -right-2.5 bg-rose-600 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs"
                    >
                      {wishlistCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <span className="hidden lg:inline text-xs font-bold">Favoritos</span>
            </button>

            {/* Shopping Cart Header Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-xs hover:shadow-md transition-all"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {cartTotalCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs"
                    >
                      {cartTotalCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-[10px] uppercase font-bold text-blue-200 block leading-tight">
                  Carrito
                </span>
                <span className="text-xs font-black block leading-tight">
                  {cartTotalCount > 0 ? formatPrice(cartSubtotalUYU) : 'Vacío'}
                </span>
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="mt-3 md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Buscar productos en DyM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2 bg-slate-100 text-slate-900 placeholder-slate-400 rounded-xl border border-slate-200 text-sm font-medium"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-slate-400 p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Categories & Navigation Tabs Bar */}
      <nav className="bg-slate-50 border-t border-slate-200 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-6 py-2">
          
          {/* Main Navigation Views */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                setActiveTab('home');
                setActiveCategory('Todas');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'home' && activeCategory === 'Todas'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              Inicio
            </button>

            <button
              onClick={() => {
                setActiveTab('wishlist');
                setIsWishlistOpen(true);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'wishlist'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-rose-100 hover:text-rose-700'
              }`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              Mis Favoritos
              {wishlistCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 bg-rose-200 text-rose-900 text-[10px] font-black rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('deals')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'deals'
                  ? 'bg-amber-500 text-slate-950 shadow-xs'
                  : 'text-amber-700 hover:bg-amber-100'
              }`}
            >
              <Flame className="w-3.5 h-3.5 fill-current" />
              Ofertas del Día
            </button>

            <button
              onClick={() => setActiveTab('bestsellers')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'bestsellers'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              Más Vendidos
            </button>
          </div>

          {/* Categories Pill Selector */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0 border-l border-slate-300 pl-4">
            <span className="text-[11px] uppercase font-bold text-slate-600 mr-1">Categorías:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveTab('home');
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat && activeTab === 'home'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-slate-900 text-white border-b border-slate-800 px-4 py-4 space-y-4"
          >
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block mb-2">Categorías</span>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveTab('home');
                      setMobileMenuOpen(false);
                    }}
                    className={`text-left px-3 py-2 rounded-lg text-xs font-medium ${
                      activeCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
