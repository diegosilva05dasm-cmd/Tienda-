import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { WishlistPanel } from './components/WishlistPanel';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { RecommendationSections } from './components/RecommendationSections';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';
import {
  Search,
  Filter,
  SlidersHorizontal,
  Flame,
  Star,
  Check,
  X,
  Sparkles,
  Heart,
  ArrowUp
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    products,
    activeCategory,
    searchQuery,
    setSearchQuery,
    onlyInStock,
    setOnlyInStock,
    onlyDeals,
    setOnlyDeals,
    sortBy,
    setSortBy,
    activeTab,
    setActiveTab,
    wishlist
  } = useStore();

  const [showScrollTop, setShowScrollTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    setActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    // Category match
    if (activeCategory !== 'Todas' && p.category !== activeCategory) {
      return false;
    }
    // Search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchTags = p.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchName && !matchBrand && !matchCategory && !matchTags) return false;
    }
    // Only in stock
    if (onlyInStock && p.stock <= 0) return false;
    // Only deals
    if (onlyDeals && !p.discountPercent) return false;

    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.priceUYU - b.priceUYU;
    if (sortBy === 'price-high') return b.priceUYU - a.priceUYU;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'discount') return (b.discountPercent || 0) - (a.discountPercent || 0);
    return 0; // 'featured'
  });

  return (
    <div className="min-h-screen bg-slate-100/60 text-slate-800 font-sans flex flex-col justify-between">
      <div>
        {/* Top Announcement Rotator */}
        <AnnouncementBar />

        {/* Header with Search & Favoritos/Carrito badges */}
        <Header />

        {/* Main Workspace Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* TAB 1: Favoritos Dedicated Page View */}
          {activeTab === 'wishlist' ? (
            <div className="py-2">
              <WishlistPanel />
            </div>
          ) : activeTab === 'deals' ? (
            /* TAB 2: Ofertas del Día Flash Deals View */
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 p-6 sm:p-8 rounded-3xl shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <Flame className="w-8 h-8 fill-current text-slate-950" />
                  <h1 className="text-2xl sm:text-3xl font-black uppercase">Todas las Ofertas del Día</h1>
                </div>
                <p className="text-xs sm:text-sm font-semibold">
                  Aprovecha precios especiales en productos seleccionados con descuento garantizado.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products
                  .filter((p) => p.discountPercent)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </div>
          ) : activeTab === 'bestsellers' ? (
            /* TAB 3: Más Vendidos View */
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-md">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-8 h-8 fill-amber-400 text-amber-400" />
                  <h1 className="text-2xl sm:text-3xl font-black">Productos Más Vendidos</h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Descubre los artículos más populares valorados por nuestros compradores en Uruguay.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products
                  .filter((p) => p.isBestSeller)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </div>
          ) : (
            /* TAB 4: Home / Catalog Workspace View */
            <div className="space-y-8">
              {/* Hero Promotional Banner */}
              {!searchQuery && activeCategory === 'Todas' && <HeroBanner />}

              {/* Filter & Sort Bar */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                  <span className="text-xs font-bold text-slate-800">
                    Mostrando <strong className="text-blue-600">{sortedProducts.length}</strong> de {products.length} productos
                  </span>
                  {activeCategory !== 'Todas' && (
                    <span className="bg-blue-100 text-blue-800 text-xs font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      {activeCategory}
                    </span>
                  )}
                </div>

                {/* Filter Checkboxes & Sort Selector */}
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <label className="flex items-center gap-1.5 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyInStock}
                      onChange={(e) => setOnlyInStock(e.target.checked)}
                      className="rounded-md border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Solo en stock</span>
                  </label>

                  <label className="flex items-center gap-1.5 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyDeals}
                      onChange={(e) => setOnlyDeals(e.target.checked)}
                      className="rounded-md border-slate-300 text-rose-600 focus:ring-rose-500"
                    />
                    <span className="text-rose-600 font-extrabold">Con Oferta</span>
                  </label>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="p-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 outline-none focus:border-blue-500"
                  >
                    <option value="featured">Destacados</option>
                    <option value="price-low">Precio: Menor a Mayor</option>
                    <option value="price-high">Precio: Mayor a Menor</option>
                    <option value="rating">Mejor Valorados</option>
                    <option value="discount">Mayor Descuento</option>
                  </select>
                </div>
              </div>

              {/* Product Catalog Grid */}
              {sortedProducts.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto">
                  <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-slate-800 mb-1">No se encontraron productos</h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Intenta cambiar los términos de búsqueda o limpiar los filtros seleccionados.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setOnlyInStock(false);
                      setOnlyDeals(false);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-xs"
                  >
                    Limpiar Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}

              {/* Recommendations & Bestsellers Sections */}
              {!searchQuery && <RecommendationSections />}
            </div>
          )}

        </main>
      </div>

      {/* Cart Slide-over Drawer */}
      <CartDrawer />

      {/* Quick View Product Modal */}
      <ProductQuickViewModal />

      {/* Toast Notifications */}
      <ToastContainer />

      {/* Floating Volver al Inicio Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 bg-slate-900 hover:bg-blue-600 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold text-xs transition-all duration-300 hover:scale-105 active:scale-95 border border-slate-700/50 backdrop-blur-xs"
          title="Volver al inicio de la tienda"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="hidden sm:inline">Volver al inicio</span>
        </button>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}
