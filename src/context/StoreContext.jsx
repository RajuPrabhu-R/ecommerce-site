import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog.js';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'nordhaus_cart_v1',
  WISHLIST: 'nordhaus_wishlist_v1',
  ORDERS: 'nordhaus_orders_v1',
  USER: 'nordhaus_user_v1',
  RECENT: 'nordhaus_recent_v1',
  NEWSLETTER: 'nordhaus_newsletter_v1',
};

const DEFAULT_USER = {
  name: 'Elena Lindqvist',
  email: 'elena.lindqvist@nordhaus.studio',
  signedIn: true,
  memberTier: 'Nord Plus',
  points: 1480,
  savedAddresses: [
    {
      id: 'addr-1',
      label: 'Home — Hamburg',
      street: 'Elbchaussee 142',
      city: 'Hamburg',
      postalCode: '22763',
      country: 'Germany',
    },
    {
      id: 'addr-2',
      label: 'Studio — Stockholm',
      street: 'Götgatan 48',
      city: 'Stockholm',
      postalCode: '118 26',
      country: 'Sweden',
    },
  ],
};

const INITIAL_ORDERS = [
  {
    id: 'NH-2026-8419',
    date: 'Dec 14, 2026',
    status: 'Delivered',
    items: [
      {
        productId: 'w-coat-01',
        title: 'Double-Breasted Camel Wool Coat',
        brand: 'NORD STUDIO',
        image: '/images/prod-women-coat.jpg',
        price: 229,
        originalPrice: 279,
        color: 'Warm Camel',
        colorHex: '#C29B75',
        size: 'M',
        quantity: 1,
      },
    ],
    subtotal: 229,
    discount: 0,
    shipping: 0,
    total: 229,
    shippingAddress: {
      fullName: 'Elena Lindqvist',
      email: 'elena.lindqvist@nordhaus.studio',
      street: 'Elbchaussee 142',
      city: 'Hamburg',
      postalCode: '22763',
      country: 'Germany',
    },
    paymentMethod: 'Klarna Pay Later',
  },
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => loadStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() =>
    loadStorage(STORAGE_KEYS.WISHLIST, ['w-coat-01', 'h-chair-01'])
  );
  const [orders, setOrders] = useState(() =>
    loadStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [user, setUser] = useState(() =>
    loadStorage(STORAGE_KEYS.USER, DEFAULT_USER)
  );
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    loadStorage(STORAGE_KEYS.RECENT, ['w-coat-01', 'm-jacket-01', 'h-lamp-01'])
  );
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(() =>
    loadStorage(STORAGE_KEYS.NEWSLETTER, false)
  );

  // Navigation & Filtering State
  const [activeDepartment, setActiveDepartment] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 1200]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [onlyDeals, setOnlyDeals] = useState(false);

  // UI Overlays & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [activePromo, setActivePromo] = useState('');
  const [toast, setToast] = useState(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify(newsletterSubscribed));
  }, [newsletterSubscribed]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  // Actions
  const addToCart = (product, { color, colorHex, size, quantity = 1 } = {}) => {
    const chosenColor = color || product.colors[0]?.name || 'Default';
    const chosenHex = colorHex || product.colors[0]?.hex || '#111111';
    const chosenSize = size || product.sizes[0] || 'One Size';

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.color === chosenColor &&
          item.size === chosenSize
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          title: product.title,
          brand: product.brand,
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice,
          color: chosenColor,
          colorHex: chosenHex,
          size: chosenSize,
          quantity,
        },
      ];
    });
    showToast(`Added "${product.title}" (${chosenSize}) to bag`);
  };

  const updateCartQty = (productId, color, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.productId === productId &&
            item.color === color &&
            item.size === size
          ) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId, color, size) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.color === color &&
            item.size === size
          )
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed from saved items`, 'info');
        return prev.filter((id) => id !== productId);
      }
      if (product) {
        showToast(`Saved "${product.title}" to wishlist`);
      }
      return [productId, ...prev];
    });
  };

  const openProductDetail = (productId) => {
    setSelectedProductId(productId);
    setRecentlyViewed((prev) => [
      productId,
      ...prev.filter((id) => id !== productId),
    ].slice(0, 8));
  };

  const selectDepartment = (dept, category = 'All') => {
    setActiveDepartment(dept);
    setActiveCategory(category);
    setOnlyDeals(dept === 'sale');
    setSelectedSizes([]);
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const placeOrder = ({ shippingAddress, paymentMethod, promoCode }) => {
    const orderNumber = `NH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderNumber,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Confirmed',
      items: [...cart],
      subtotal: cartSubtotal,
      discount: promoDiscount,
      shipping: shippingCost,
      total: cartTotal,
      shippingAddress,
      paymentMethod,
      promoCode: promoCode || undefined,
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (user.signedIn) {
      setUser((prev) => ({
        ...prev,
        points: prev.points + Math.round(cartTotal),
      }));
    }
    setCart([]);
    setActivePromo('');
    showToast(`Order ${orderNumber} confirmed!`);
    return newOrder;
  };

  const signInUser = ({ name, email }) => {
    setUser((prev) => ({
      ...prev,
      name: name || prev.name,
      email: email || prev.email,
      signedIn: true,
    }));
    showToast(`Welcome back, ${name || user.name}`);
  };

  const signOutUser = () => {
    setUser((prev) => ({ ...prev, signedIn: false }));
    showToast('Signed out', 'info');
  };

  // Computed values
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const promoDiscount = useMemo(() => {
    const code = activePromo.trim().toUpperCase();
    if (code === 'NORD20') return Math.round(cartSubtotal * 0.2);
    if (code === 'HAUS15') return Math.round(cartSubtotal * 0.15);
    if (code === 'WELCOME10') return Math.round(cartSubtotal * 0.1);
    return 0;
  }, [activePromo, cartSubtotal]);

  const freeShippingThreshold = 99;
  const shippingCost =
    cartSubtotal === 0 || cartSubtotal - promoDiscount >= freeShippingThreshold
      ? 0
      : 6.95;

  const cartTotal = Math.max(0, cartSubtotal - promoDiscount + shippingCost);

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) || null,
    [selectedProductId]
  );

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeDepartment === 'sale' || onlyDeals) {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    } else if (activeDepartment !== 'all') {
      list = list.filter((p) => p.department === activeDepartment);
    }

    if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.department.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    list = list.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => (b.badge === 'NEW IN' ? 1 : 0) - (a.badge === 'NEW IN' ? 1 : 0));
        break;
      default:
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return list;
  }, [
    activeDepartment,
    activeCategory,
    searchQuery,
    priceRange,
    selectedSizes,
    onlyDeals,
    sortBy,
  ]);

  const value = {
    products: PRODUCTS,
    filteredProducts,
    cart,
    cartCount,
    cartSubtotal,
    promoDiscount,
    shippingCost,
    cartTotal,
    freeShippingThreshold,
    wishlist,
    orders,
    user,
    recentlyViewed,
    newsletterSubscribed,
    setNewsletterSubscribed,
    activeDepartment,
    setActiveDepartment,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    selectedSizes,
    setSelectedSizes,
    onlyDeals,
    setOnlyDeals,
    activePromo,
    setActivePromo,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    isAccountOpen,
    setIsAccountOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    selectedProduct,
    openProductDetail,
    closeProductDetail: () => setSelectedProductId(null),
    selectDepartment,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    placeOrder,
    signInUser,
    signOutUser,
    toast,
    showToast,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
