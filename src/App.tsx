import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomepageSections } from './components/HomepageSections';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { AccountModal } from './components/AccountModal';
import { CompareModal } from './components/CompareModal';
import { RuralLogisticsPortal } from './components/RuralLogisticsPortal';
import { Footer } from './components/Footer';
import { PRODUCTS, CATEGORIES, TOP_BRANDS } from './data/products';
import {
  Product,
  CartItem,
  CategoryType,
  PlacedOrder,
  UserAccount,
  OrderStatus,
} from './types';
import {
  SlidersHorizontal,
  Search,
  RotateCcw,
  Truck,
  CheckCircle,
  Scale,
  X,
  ChevronDown,
} from 'lucide-react';

const STORAGE_KEYS = {
  CART: 'voltix_cart_v2',
  WISHLIST: 'voltix_wishlist_v2',
  USER: 'voltix_user_v2',
  ORDERS: 'voltix_orders_v2',
  RECENT: 'voltix_recent_v2',
};

const INITIAL_SAMPLE_ORDER: PlacedOrder = {
  orderId: 'VTX-842109',
  date: 'Dec 02, 2026',
  items: [{ product: PRODUCTS[0], quantity: 1 }],
  subtotal: 189,
  productSavings: 40,
  couponDiscount: 18.9,
  shipping: 0,
  tax: 11.91,
  total: 182.01,
  customer: {
    fullName: 'Alex Vance',
    email: 'alex.vance@example.com',
    phone: '+1 (555) 234-8901',
    address: '42 Silicon Avenue, Apt 4B',
    city: 'Boulder',
    postalCode: '80301',
    country: 'United States',
    paymentMethod: 'cod',
  },
  status: 'Shipped',
  paymentStatus: 'Cash on Delivery (Due on Receipt)',
  estimatedDelivery: 'Arriving Tomorrow by 6:00 PM',
  trackingSteps: [
    { status: 'Processing', label: 'Order Received', timestamp: 'Dec 02 · 10:15 AM', completed: true },
    { status: 'Shipped', label: 'Dispatched from Hub', timestamp: 'Dec 03 · 02:40 PM', completed: true },
    { status: 'Out for Delivery', label: 'With Courier', timestamp: 'Pending', completed: false },
    { status: 'Delivered', label: 'Delivered', timestamp: 'Pending', completed: false },
  ],
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  // Navigation & Advanced Filtering State
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<
    'featured' | 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
  >('featured');
  const [visibleCount, setVisibleCount] = useState<number>(12);

  // Persistent Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.CART, [{ product: PRODUCTS[0], quantity: 1 }])
  );
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>('VOLT10');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Persistent Wishlist State
  const [wishlist, setWishlist] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.WISHLIST, [PRODUCTS[1], PRODUCTS[8]])
  );
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Persistent User Account & Orders State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadFromStorage(STORAGE_KEYS.USER, null)
  );
  const [orders, setOrders] = useState<PlacedOrder[]>(() =>
    loadFromStorage(STORAGE_KEYS.ORDERS, [INITIAL_SAMPLE_ORDER])
  );
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountInitialTab, setAccountInitialTab] = useState<
    'profile' | 'addresses' | 'orders' | 'wishlist' | 'settings'
  >('profile');

  // Recently Viewed State
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() =>
    loadFromStorage(STORAGE_KEYS.RECENT, [PRODUCTS[8], PRODUCTS[18], PRODUCTS[27]])
  );

  // Product Comparison State (up to 4 products)
  const [compareList, setCompareList] = useState<Product[]>([PRODUCTS[8], PRODUCTS[9]]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Product Detail Modal State
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Preserved Rural Logistics Portal Modal State
  const [logisticsOpen, setLogisticsOpen] = useState(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Save persistent slices to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } catch {}
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed]);

  const showToast = (msg: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const catalogRef = useRef<HTMLDivElement | null>(null);

  const scrollToCatalog = () => {
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Open PDP & track recently viewed
  const handleOpenProduct = (product: Product) => {
    setActiveProduct(product);
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${quantity > 1 ? `${quantity}x ` : ''}"${product.name}" to cart`);
  };

  const handleBuyNow = (product: Product, quantity = 1) => {
    handleAddToCart(product, quantity);
    setCheckoutOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Removed item from cart');
  };

  const handleApplyCoupon = (code: string): { ok: boolean; message: string } => {
    const c = code.toUpperCase();
    const subtotal = cartItems.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    if (c === 'VOLT10') {
      setAppliedCoupon('VOLT10');
      showToast('Coupon VOLT10 applied (10% off)');
      return { ok: true, message: '10% discount applied.' };
    }
    if (c === 'TECH15') {
      if (subtotal < 200) {
        return { ok: false, message: 'TECH15 requires a minimum subtotal of $200.' };
      }
      setAppliedCoupon('TECH15');
      showToast('Coupon TECH15 applied (15% off)');
      return { ok: true, message: '15% discount applied.' };
    }
    if (c === 'SAVE50') {
      if (subtotal < 500) {
        return { ok: false, message: 'SAVE50 requires a minimum subtotal of $500.' };
      }
      setAppliedCoupon('SAVE50');
      showToast('Coupon SAVE50 applied ($50 off)');
      return { ok: true, message: '$50 discount applied.' };
    }
    return {
      ok: false,
      message: 'Invalid code. Try VOLT10 (10% off), TECH15 ($200+), or SAVE50 ($500+).',
    };
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed');
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    const isSaved = wishlist.some((p) => p.id === product.id);
    if (isSaved) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showToast(`Removed "${product.name}" from wishlist`);
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast(`Saved "${product.name}" to wishlist`);
    }
  };

  // Comparison Handlers
  const handleToggleCompare = (product: Product) => {
    const exists = compareList.some((p) => p.id === product.id);
    if (exists) {
      setCompareList((prev) => prev.filter((p) => p.id !== product.id));
      showToast(`Removed "${product.name}" from comparison`);
    } else {
      if (compareList.length >= 4) {
        showToast('You can compare up to 4 gadgets at a time');
        return;
      }
      setCompareList((prev) => [...prev, product]);
      showToast(`Added "${product.name}" to comparison`);
    }
  };

  // Order Handlers
  const handleOrderPlaced = (order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    showToast(`Order #${order.orderId} saved to Order History`);
  };

  const handleCancelOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.orderId === orderId && o.status === 'Processing'
          ? { ...o, status: 'Cancelled' }
          : o
      )
    );
    showToast(`Order #${orderId} cancelled`);
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const sequence: OrderStatus[] = [
      'Processing',
      'Shipped',
      'Out for Delivery',
      'Delivered',
    ];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.orderId !== orderId || o.status === 'Cancelled') return o;
        const idx = sequence.indexOf(o.status);
        if (idx === -1 || idx >= sequence.length - 1) return o;
        const nextStatus = sequence[idx + 1];
        return {
          ...o,
          status: nextStatus,
          estimatedDelivery:
            nextStatus === 'Delivered' ? 'Delivered on Dec 06, 2026' : o.estimatedDelivery,
        };
      })
    );
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (selectedBrand !== 'All' && item.brand !== selectedBrand) return false;
      if (item.price > maxPrice) return false;
      if (item.rating < minRating) return false;
      if (inStockOnly && !item.inStock) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popularity')
        return (b.popularityScore || b.reviewsCount) - (a.popularityScore || a.reviewsCount);
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedBrand, maxPrice, minRating, inStockOnly, searchQuery, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const totalCartCount = cartItems.reduce((acc, it) => acc + it.quantity, 0);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedBrand !== 'All' ||
    maxPrice < 2000 ||
    minRating > 0 ||
    inStockOnly;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedBrand('All');
    setSearchQuery('');
    setMaxPrice(2000);
    setMinRating(0);
    setInStockOnly(false);
    setVisibleCount(12);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900 selection:bg-amber-400 selection:text-slate-950">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 border border-slate-700">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        compareCount={compareList.length}
        currentUser={currentUser}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenAccount={() => {
          setAccountInitialTab('profile');
          setAccountOpen(true);
        }}
        onOpenLogistics={() => setLogisticsOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setVisibleCount(12);
        }}
        onSelectProduct={handleOpenProduct}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* Storefront Hero */}
      <Hero
        onExploreClick={scrollToCatalog}
        onBrowseDealsClick={() => {
          setSelectedCategory('All');
          setSortBy('popularity');
          scrollToCatalog();
        }}
      />

      {/* Curated Homepage Discovery Sections */}
      <HomepageSections
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setVisibleCount(12);
          scrollToCatalog();
        }}
        onSelectBrand={(brand) => {
          setSelectedBrand(brand);
          setVisibleCount(12);
          scrollToCatalog();
        }}
        onSelectProduct={handleOpenProduct}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        recentlyViewed={recentlyViewed}
      />

      {/* FULL CATALOG & ADVANCED SEARCH / FILTER BROWSER */}
      <main
        ref={catalogRef}
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full"
      >
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 tracking-wider uppercase mb-1">
              <span>Full Electronics Catalog</span>
              <span aria-hidden="true">&bull;</span>
              <span>{PRODUCTS.length} Products Available</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Explore Smartphones, Laptops, Audio &amp; Gear
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLogisticsOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-amber-100/70 hover:bg-amber-100 border border-amber-300 rounded-lg transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4 text-amber-700" />
              <span>Rural Logistics Dispatch Login</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="pt-6 pb-4 flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.label;
            return (
              <button
                key={cat.label}
                onClick={() => {
                  setSelectedCategory(cat.label);
                  setVisibleCount(12);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-slate-700 text-slate-200' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Advanced Filter Bar: Brand, Price Range, Customer Rating, In-Stock, Sort */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Brand Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">Brand:</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filter by brand"
                className="bg-slate-50 border border-slate-300 text-slate-800 rounded-lg py-1.5 px-2.5 font-medium focus:outline-hidden focus:border-slate-900 cursor-pointer"
              >
                <option value="All">All Brands</option>
                {TOP_BRANDS.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-600">Max Price:</span>
              <input
                type="range"
                min={50}
                max={2000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum price filter"
                className="w-24 sm:w-32 accent-slate-900 cursor-pointer"
              />
              <span className="font-mono font-bold text-slate-900 w-14 tabular-nums">
                {maxPrice >= 2000 ? 'Any' : `$${maxPrice}`}
              </span>
            </div>

            {/* Customer Rating Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">Rating:</span>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                aria-label="Minimum customer rating"
                className="bg-slate-50 border border-slate-300 text-slate-800 rounded-lg py-1.5 px-2.5 font-medium focus:outline-hidden focus:border-slate-900 cursor-pointer"
              >
                <option value={0}>All Ratings</option>
                <option value={4.5}>4.5★ &amp; above</option>
                <option value={4.7}>4.7★ &amp; above</option>
                <option value={4.9}>4.9★ Top Rated</option>
              </select>
            </div>

            {/* In Stock Toggle */}
            <label className="flex items-center gap-1.5 cursor-pointer select-none text-slate-700 font-medium">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded border-slate-300 text-slate-900"
              />
              <span>In stock only</span>
            </label>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-600">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="bg-slate-50 border border-slate-300 text-slate-800 rounded-lg py-1.5 px-2.5 font-medium focus:outline-hidden focus:border-slate-900 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="popularity">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Active Filter Summary Strip */}
        {hasActiveFilters && (
          <div className="mb-6 px-4 py-2.5 bg-slate-100 rounded-lg flex items-center justify-between text-xs text-slate-600 flex-wrap gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span>
                Showing <strong>{filteredProducts.length}</strong> matching products
              </span>
              {selectedCategory !== 'All' && (
                <span>
                  &bull; Category: <strong>{selectedCategory}</strong>
                </span>
              )}
              {selectedBrand !== 'All' && (
                <span>
                  &bull; Brand: <strong>{selectedBrand}</strong>
                </span>
              )}
              {maxPrice < 2000 && (
                <span>
                  &bull; Under <strong className="font-mono">${maxPrice}</strong>
                </span>
              )}
              {minRating > 0 && (
                <span>
                  &bull; <strong>{minRating}★+</strong>
                </span>
              )}
              {searchQuery && (
                <span>
                  &bull; Search: &ldquo;<strong>{searchQuery}</strong>&rdquo;
                </span>
              )}
            </div>
            <button
              onClick={resetFilters}
              className="text-amber-700 hover:text-amber-900 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {displayedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {displayedProducts.map((product) => {
                const isWishlisted = wishlist.some((p) => p.id === product.id);
                const isCompared = compareList.some((p) => p.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onQuickView={handleOpenProduct}
                    isWishlisted={isWishlisted}
                    onToggleWishlist={handleToggleWishlist}
                    isCompared={isCompared}
                    onToggleCompare={handleToggleCompare}
                  />
                );
              })}
            </div>

            {/* Pagination / Load More Controls */}
            {filteredProducts.length > displayedProducts.length && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    Load More Products ({filteredProducts.length - displayedProducts.length} remaining)
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setVisibleCount(filteredProducts.length)}
                  className="px-4 py-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Show All ({filteredProducts.length})
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto my-8 space-y-4 shadow-xs">
            <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">No electronics match your filters</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Try widening your price range, clearing the brand filter, or resetting search terms.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              Show All {PRODUCTS.length} Products
            </button>
          </div>
        )}

        {/* Preserved Rural Logistics Context Showcase Banner */}
        <section className="mt-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-10 text-white border border-slate-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <Truck className="w-4 h-4" />
                <span>Rural Logistics Platform Integration</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                Specialized Field Dispatch &amp; Village Depot Authentication
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                Designed specifically for rural logistics drivers and depot operators. Built with
                48px+ touch targets, 2G low-bandwidth resilience, sunlight-mode high contrast,
                and multi-language audio prompts.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <button
                onClick={() => setLogisticsOpen(true)}
                className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all text-center cursor-pointer"
              >
                Launch Rural Logistics Login
              </button>
              <button
                onClick={() => setLogisticsOpen(true)}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-colors text-center cursor-pointer"
              >
                View UI/UX Architecture &amp; Rationale
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Product Comparison Tray */}
      {compareList.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 max-w-[95vw]">
          <div className="flex items-center gap-2 text-xs font-semibold shrink-0">
            <Scale className="w-4 h-4 text-amber-400" />
            <span>Compare ({compareList.length}/4):</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto max-w-xs">
            {compareList.map((item) => (
              <span
                key={item.id}
                className="text-[11px] bg-slate-800 px-2 py-0.5 rounded truncate max-w-[110px]"
              >
                {item.name}
              </span>
            ))}
          </div>
          <button
            onClick={() => setCompareOpen(true)}
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg cursor-pointer whitespace-nowrap"
          >
            Compare Specs
          </button>
          <button
            onClick={() => setCompareList([])}
            className="p-1 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Clear comparison tray"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Full Product Detail Modal */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        isWishlisted={activeProduct ? wishlist.some((p) => p.id === activeProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        isCompared={activeProduct ? compareList.some((p) => p.id === activeProduct.id) : false}
        onToggleCompare={handleToggleCompare}
        onSelectProduct={handleOpenProduct}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => setCheckoutOpen(true)}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cartItems}
        onOrderPlaced={handleOrderPlaced}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
        currentUser={currentUser}
        onOpenOrderHistory={() => {
          if (!currentUser) {
            setAccountOpen(true);
          } else {
            setAccountInitialTab('orders');
            setAccountOpen(true);
          }
        }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        items={wishlist}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
      />

      {/* User Account & Order Management Modal */}
      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        user={currentUser}
        onLogin={(u) => {
          setCurrentUser(u);
          showToast(`Signed in as ${u.fullName}`);
        }}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Signed out of account');
        }}
        onUpdateUser={(u) => {
          setCurrentUser(u);
          showToast('Account updated');
        }}
        orders={orders}
        onCancelOrder={handleCancelOrder}
        onAdvanceOrderStatus={handleAdvanceOrderStatus}
        wishlist={wishlist}
        onRemoveWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        initialTab={accountInitialTab}
      />

      {/* Side-by-Side Product Comparison Modal */}
      <CompareModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        items={compareList}
        onRemoveItem={handleToggleCompare}
        onClearAll={() => setCompareList([])}
        onAddToCart={(p) => handleAddToCart(p, 1)}
      />

      {/* Preserved Rural Logistics Platform Login Portal Modal */}
      <RuralLogisticsPortal
        isOpen={logisticsOpen}
        onClose={() => setLogisticsOpen(false)}
      />

      {/* Global Storefront Footer */}
      <Footer onOpenLogistics={() => setLogisticsOpen(true)} />
    </div>
  );
}
