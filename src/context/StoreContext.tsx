import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Product,
  WishlistItem,
  CartItem,
  Currency,
  DepartmentShipping,
  Coupon,
  Toast,
  ViewTab
} from '../types';
import {
  INITIAL_PRODUCTS,
  URUGUAY_DEPARTMENTS,
  VALID_COUPONS,
  EXCHANGE_RATES
} from '../data/products';
import confetti from 'canvas-confetti';

interface StoreContextType {
  // Products & Categories
  products: Product[];
  categories: string[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  onlyInStock: boolean;
  setOnlyInStock: (val: boolean) => void;
  onlyDeals: boolean;
  setOnlyDeals: (val: boolean) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;

  // Active View Tab
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;

  // Wishlist / Favoritos
  wishlist: WishlistItem[];
  addToWishlist: (productId: string, quantity?: number) => void;
  removeFromWishlist: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  updateWishlistQty: (productId: string, qty: number) => void;
  toggleWishlistSelect: (productId: string) => void;
  selectAllWishlist: (selected: boolean) => void;
  clearWishlist: () => void;
  moveSelectedWishlistToCart: () => void;
  moveAllWishlistToCart: () => void;
  moveWishlistItemToCart: (productId: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  getCartItemQty: (productId: string) => number;
  cartTotalCount: number;
  cartSubtotalUYU: number;

  // Currency & Formatting
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  formatPrice: (amountUYU: number) => string;

  // Shipping & Coupons
  selectedDepartment: DepartmentShipping;
  setSelectedDepartment: (dept: DepartmentShipping) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  shippingCostUYU: number;
  freeShippingThresholdUYU: number;
  cartDiscountUYU: number;
  cartFinalTotalUYU: number;

  // Recently Viewed & Recommendations
  recentlyViewed: Product[];
  addRecentlyViewed: (product: Product) => void;
  getRelatedProducts: (product: Product) => Product[];
  getRecommendedProducts: () => Product[];

  // Toasts
  toasts: Toast[];
  addToast: (type: Toast['type'], title: string, message: string) => void;
  removeToast: (id: string) => void;

  // Modals & Drawers
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // WhatsApp Order
  generateWhatsAppMessage: (customAddress?: string) => string;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  WISHLIST: 'sanducompra_multitienda_wishlist_v1',
  CART: 'sanducompra_multitienda_cart_v1',
  RECENTLY_VIEWED: 'sanducompra_multitienda_recent_v1',
  CURRENCY: 'sanducompra_multitienda_currency_v1',
  DEPT: 'sanducompra_multitienda_dept_v1',
};

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [onlyDeals, setOnlyDeals] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [activeTab, setActiveTab] = useState<ViewTab>('home');

  // Wishlist State
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Recently Viewed State
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.RECENTLY_VIEWED);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Currency State
  const [currency, setCurrencyState] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CURRENCY) as Currency;
      return saved || 'UYU';
    } catch {
      return 'UYU';
    }
  });

  // Department State
  const [selectedDepartment, setSelectedDepartmentState] = useState<DepartmentShipping>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.DEPT);
      if (saved) {
        const parsed = JSON.parse(saved);
        const match = URUGUAY_DEPARTMENTS.find(d => d.code === parsed.code);
        if (match) return match;
      }
    } catch {}
    return URUGUAY_DEPARTMENTS[0]; // Default Montevideo
  });

  // Applied Coupon
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modals & Panels
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Sync LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.error('Error saving wishlist to localStorage', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(recentlyViewedIds));
    } catch (e) {
      console.error('Error saving recently viewed', e);
    }
  }, [recentlyViewedIds]);

  const setCurrency = (curr: Currency) => {
    setCurrencyState(curr);
    localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENCY, curr);
    addToast('info', 'Moneda actualizada', `Precios mostrados en ${curr}`);
  };

  const setSelectedDepartment = (dept: DepartmentShipping) => {
    setSelectedDepartmentState(dept);
    localStorage.setItem(LOCAL_STORAGE_KEYS.DEPT, JSON.stringify(dept));
    addToast('info', 'Ubicación seleccionada', `Costo de envío actualizado para ${dept.name}`);
  };

  // Toast Helper
  const addToast = (type: Toast['type'], title: string, message: string) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev.slice(-4), { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Categories list derived from products
  const categories = ['Todas', ...Array.from(new Set(products.map(p => p.category)))];

  // Price formatting
  const formatPrice = (amountUYU: number): string => {
    const rate = EXCHANGE_RATES[currency] || 1;
    const converted = amountUYU * rate;

    if (currency === 'UYU') {
      return `$ ${Math.round(converted).toLocaleString('es-UY')}`;
    } else if (currency === 'USD') {
      return `US$ ${converted.toFixed(2)}`;
    } else {
      return `R$ ${converted.toFixed(2)}`;
    }
  };

  // Wishlist Helpers
  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.productId === productId);
  };

  const addToWishlist = (productId: string, quantity = 1) => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    if (isInWishlist(productId)) {
      addToast('info', 'En Favoritos', `"${prod.name}" ya se encuentra en tus Favoritos.`);
      return;
    }

    setWishlist(prev => [
      ...prev,
      { productId, addedAt: Date.now(), quantity: Math.min(quantity, prod.stock), selected: true }
    ]);
    addToast('success', 'Guardado en Favoritos', `"${prod.name}" se agregó a tu Lista de Deseos.`);
  };

  const removeFromWishlist = (productId: string) => {
    const prod = products.find(p => p.id === productId);
    setWishlist(prev => prev.filter(item => item.productId !== productId));
    if (prod) {
      addToast('info', 'Eliminado de Favoritos', `"${prod.name}" se quitó de tu lista.`);
    }
  };

  const toggleWishlist = (productId: string) => {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  const updateWishlistQty = (productId: string, qty: number) => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    const safeQty = Math.max(1, Math.min(qty, prod.stock));
    setWishlist(prev =>
      prev.map(item => (item.productId === productId ? { ...item, quantity: safeQty } : item))
    );
  };

  const toggleWishlistSelect = (productId: string) => {
    setWishlist(prev =>
      prev.map(item =>
        item.productId === productId ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const selectAllWishlist = (selected: boolean) => {
    setWishlist(prev => prev.map(item => ({ ...item, selected })));
  };

  const clearWishlist = () => {
    setWishlist([]);
    addToast('info', 'Favoritos Vacíos', 'Se han eliminado todos los productos de tus favoritos.');
  };

  // Cart Helpers
  const getCartItemQty = (productId: string) => {
    const found = cart.find(item => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  const addToCart = (product: Product, quantity = 1) => {
    if (product.stock <= 0) {
      addToast('error', 'Sin Stock', `El producto "${product.name}" se encuentra agotado.`);
      return;
    }

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const currentQty = prev[existingIndex].quantity;
        const newQty = Math.min(currentQty + quantity, product.stock);
        if (newQty === currentQty) {
          addToast(
            'warning',
            'Límite de Stock',
            `Alcanzaste el máximo de stock disponible (${product.stock} unidades) para "${product.name}".`
          );
          return prev;
        }
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], quantity: newQty };
        addToast(
          'success',
          'Carrito Actualizado',
          `Se aumentó la cantidad de "${product.name}" a ${newQty} unidades.`
        );
        return updated;
      } else {
        const initialQty = Math.min(quantity, product.stock);
        addToast(
          'success',
          'Agregado al Carrito',
          `"${product.name}" (${initialQty} unid.) se agregó al carrito.`
        );
        return [...prev, { product, quantity: initialQty }];
      }
    });

    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find(i => i.product.id === productId);
    setCart(prev => prev.filter(i => i.product.id !== productId));
    if (item) {
      addToast('info', 'Producto Quitado', `"${item.product.name}" se quitó del carrito.`);
    }
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => {
        if (item.product.id === productId) {
          const safeQty = Math.min(qty, item.product.stock);
          if (qty > item.product.stock) {
            addToast(
              'warning',
              'Stock Máximo',
              `Solo hay ${item.product.stock} unidades disponibles de "${item.product.name}".`
            );
          }
          return { ...item, quantity: safeQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    addToast('info', 'Carrito Vacío', 'Se eliminaron todos los productos del carrito.');
  };

  // Transfer Wishlist Items to Cart
  const moveWishlistItemToCart = (productId: string) => {
    const item = wishlist.find(w => w.productId === productId);
    const prod = products.find(p => p.id === productId);
    if (!item || !prod) return;

    addToCart(prod, item.quantity);
  };

  const moveSelectedWishlistToCart = () => {
    const selectedItems = wishlist.filter(w => w.selected);
    if (selectedItems.length === 0) {
      addToast('warning', 'Sin Selección', 'Selecciona al menos un favorito marcando la casilla.');
      return;
    }

    let addedCount = 0;
    selectedItems.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod && prod.stock > 0) {
        addToCart(prod, item.quantity);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      addToast(
        'success',
        'Favoritos al Carrito',
        `Se movieron ${addedCount} productos seleccionados al carrito.`
      );
    }
  };

  const moveAllWishlistToCart = () => {
    if (wishlist.length === 0) {
      addToast('warning', 'Favoritos Vacíos', 'No tienes productos en tu lista de favoritos.');
      return;
    }

    let addedCount = 0;
    wishlist.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod && prod.stock > 0) {
        addToCart(prod, item.quantity);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      addToast(
        'success',
        '¡Todos al Carrito!',
        `Se transfirieron todos tus favoritos disponibles al carrito de compras.`
      );
    }
  };

  // Coupon application
  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    const found = VALID_COUPONS.find(c => c.code === cleanCode);

    if (!found) {
      addToast('error', 'Cupón Inválido', `El código "${code}" no es válido o ha expirado.`);
      return false;
    }

    const subtotal = cartSubtotalUYU;
    if (subtotal < found.minPurchaseUYU) {
      addToast(
        'warning',
        'Monto Mínimo',
        `Este cupón requiere una compra mínima de ${formatPrice(found.minPurchaseUYU)}.`
      );
      return false;
    }

    setAppliedCoupon(found);
    addToast('success', '¡Cupón Aplicado!', found.description);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('info', 'Cupón Removido', 'Se ha eliminado el descuento del cupón.');
  };

  // Cart Calculations
  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const cartSubtotalUYU = cart.reduce((acc, item) => {
    return acc + item.product.priceUYU * item.quantity;
  }, 0);

  const freeShippingThresholdUYU = 2000;

  // Shipping cost
  const isFreeShipping =
    cartSubtotalUYU >= freeShippingThresholdUYU ||
    appliedCoupon?.type === 'freeship';

  const shippingCostUYU = cart.length === 0 ? 0 : isFreeShipping ? 0 : selectedDepartment.costUYU;

  // Discount
  let cartDiscountUYU = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percent') {
      cartDiscountUYU = (cartSubtotalUYU * appliedCoupon.value) / 100;
    } else if (appliedCoupon.type === 'fixed') {
      cartDiscountUYU = Math.min(appliedCoupon.value, cartSubtotalUYU);
    }
  }

  const cartFinalTotalUYU = Math.max(0, cartSubtotalUYU - cartDiscountUYU + shippingCostUYU);

  // Recently Viewed & Recommendations
  const addRecentlyViewed = (product: Product) => {
    setRecentlyViewedIds(prev => {
      const filtered = prev.filter(id => id !== product.id);
      return [product.id, ...filtered].slice(0, 10);
    });
  };

  const recentlyViewed = recentlyViewedIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => p !== undefined);

  const getRelatedProducts = (product: Product) => {
    return products
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
  };

  const getRecommendedProducts = () => {
    // Recommend top rated or high discount products
    return products
      .slice()
      .sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0))
      .slice(0, 6);
  };

  // WhatsApp Message Generator
  const generateWhatsAppMessage = (customAddress = ''): string => {
    if (cart.length === 0) return 'Hola SanduCompra Multitienda, quisiera realizar una consulta.';

    let text = `*¡Hola SanduCompra Multitienda! Quisiera realizar el siguiente pedido:*\n\n`;
    text += `*🛍️ DETALLE DEL PEDIDO:*\n`;

    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.product.name}*\n`;
      text += `   • Cantidad: ${item.quantity}\n`;
      text += `   • Precio Unit: ${formatPrice(item.product.priceUYU)}\n`;
      text += `   • Subtotal: ${formatPrice(item.product.priceUYU * item.quantity)}\n\n`;
    });

    text += `------------------------------------\n`;
    text += `*Subtotal:* ${formatPrice(cartSubtotalUYU)}\n`;
    if (cartDiscountUYU > 0) {
      text += `*Descuento Cupón (${appliedCoupon?.code}):* -${formatPrice(cartDiscountUYU)}\n`;
    }
    text += `*Envío (${selectedDepartment.name}):* ${
      shippingCostUYU === 0 ? '¡GRATIS!' : formatPrice(shippingCostUYU)
    }\n`;
    text += `*TOTAL A PAGAR:* *${formatPrice(cartFinalTotalUYU)}*\n`;
    text += `------------------------------------\n\n`;

    if (customAddress) {
      text += `📍 *Dirección de Entrega:* ${customAddress}\n`;
    }
    text += `🏬 *Departamento:* ${selectedDepartment.name} (${selectedDepartment.estimatedDays})\n`;
    text += `💱 *Moneda:* ${currency}\n\n`;
    text += `Quedo a la espera de confirmación de medios de pago. ¡Muchas gracias!`;

    return encodeURIComponent(text);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        priceRange,
        setPriceRange,
        onlyInStock,
        setOnlyInStock,
        onlyDeals,
        setOnlyDeals,
        sortBy,
        setSortBy,

        activeTab,
        setActiveTab,

        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        updateWishlistQty,
        toggleWishlistSelect,
        selectAllWishlist,
        clearWishlist,
        moveSelectedWishlistToCart,
        moveAllWishlistToCart,
        moveWishlistItemToCart,

        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        getCartItemQty,
        cartTotalCount,
        cartSubtotalUYU,

        currency,
        setCurrency,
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

        recentlyViewed,
        addRecentlyViewed,
        getRelatedProducts,
        getRecommendedProducts,

        toasts,
        addToast,
        removeToast,

        quickViewProduct,
        setQuickViewProduct,
        isWishlistOpen,
        setIsWishlistOpen,
        isCartOpen,
        setIsCartOpen,

        generateWhatsAppMessage
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
