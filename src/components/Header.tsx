import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ShoppingBag,
  Search,
  Truck,
  Menu,
  X,
  Heart,
  User,
  Scale,
  ArrowRight,
} from 'lucide-react';
import { CategoryType, Product, UserAccount } from '../types';
import { PRODUCTS } from '../data/products';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  compareCount: number;
  currentUser: UserAccount | null;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenCompare: () => void;
  onOpenAccount: () => void;
  onOpenLogistics: () => void;
  onSelectCategory: (cat: CategoryType) => void;
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onScrollToCatalog: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  compareCount,
  currentUser,
  onOpenCart,
  onOpenWishlist,
  onOpenCompare,
  onOpenAccount,
  onOpenLogistics,
  onSelectCategory,
  onSelectProduct,
  searchQuery,
  onSearchChange,
  onScrollToCatalog,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleNavCategory = (cat: CategoryType) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    onScrollToCatalog();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Slim Notice Strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 text-center flex items-center justify-center gap-3 flex-wrap">
        <span>Big Gadget Deals · Use code <strong className="text-amber-400 font-mono">VOLT10</strong> for 10% off</span>
        <span className="text-slate-500 hidden sm:inline" aria-hidden="true">·</span>
        <span className="hidden md:inline">Free express delivery over $99</span>
        <span className="text-slate-500 hidden sm:inline" aria-hidden="true">·</span>
        <button
          onClick={onOpenLogistics}
          className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-medium underline underline-offset-2 transition-colors cursor-pointer"
        >
          <Truck className="w-3 h-3" />
          <span>Rural Logistics Portal</span>
        </button>
      </div>

      {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (Clean Nav Links) — Zone 3 (Primary Actions) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Single text wordmark */}
        <button
          onClick={() => {
            onSelectCategory('All');
            onSearchChange('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 hover:text-amber-600 transition-colors cursor-pointer flex items-center gap-2 shrink-0 whitespace-nowrap"
        >
          <span className="w-8 h-8 rounded bg-slate-900 text-white flex items-center justify-center font-mono text-sm font-black">
            V
          </span>
          <span>Voltix Hardware</span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => handleNavCategory('Smartphones')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            Smartphones
          </button>
          <button
            onClick={() => handleNavCategory('Laptops')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            Laptops
          </button>
          <button
            onClick={() => handleNavCategory('Headphones & Earbuds')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            Audio
          </button>
          <button
            onClick={() => handleNavCategory('Smartwatches')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            Smartwatches
          </button>
          <button
            onClick={() => handleNavCategory('Gaming Accessories')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            Gaming
          </button>
          <button
            onClick={() => handleNavCategory('All')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            All Electronics
          </button>
        </nav>

        {/* Search Input with Live Suggestions */}
        <div ref={searchContainerRef} className="relative flex-1 max-w-xs sm:max-w-sm lg:max-w-md hidden sm:block">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setSearchFocused(false);
                  onScrollToCatalog();
                }
              }}
              placeholder="Search iPhone 16, MacBook, Sony ANC, SSD..."
              aria-label="Search electronics catalog"
              className="w-full pl-9 pr-8 py-2 text-xs bg-slate-100 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-hidden focus:border-slate-900 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Live Search Suggestions Dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
              {suggestions.length > 0 ? (
                <div>
                  <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-[11px] font-semibold text-slate-500 flex justify-between">
                    <span>Instant Matches</span>
                    <span>{suggestions.length} shown</span>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {suggestions.map((prod) => (
                      <button
                        key={prod.id}
                        onClick={() => {
                          setSearchFocused(false);
                          onSelectProduct(prod);
                        }}
                        className="w-full px-3 py-2.5 flex items-center gap-3 hover:bg-slate-50 text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-10 h-10 object-cover rounded border border-slate-200 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-slate-900 truncate">
                            {prod.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {prod.brand} · {prod.category}
                          </div>
                        </div>
                        <div className="text-xs font-bold font-mono text-slate-900 shrink-0">
                          ${prod.price.toFixed(0)}
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      setSearchFocused(false);
                      onScrollToCatalog();
                    }}
                    className="w-full px-3 py-2 bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-800 cursor-pointer"
                  >
                    <span>See all results for &ldquo;{searchQuery}&rdquo;</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  No exact matches for &ldquo;{searchQuery}&rdquo;. Try &ldquo;iPhone&rdquo;, &ldquo;Laptop&rdquo;, or &ldquo;Watch&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compare Button */}
          <button
            onClick={onOpenCompare}
            className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Compare Gadgets"
            aria-label="Compare Gadgets"
          >
            <Scale className="w-5 h-5" />
            {compareCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                {compareCount}
              </span>
            )}
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Saved Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Account / Orders Button */}
          <button
            onClick={onOpenAccount}
            className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            title="Account, Profile & Orders"
            aria-label="User Account"
          >
            <User className="w-4 h-4" />
            <span className="hidden md:inline max-w-[90px] truncate">
              {currentUser ? currentUser.fullName.split(' ')[0] : 'Account'}
            </span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline font-medium">Cart</span>
            <span className="px-1.5 py-0.2 bg-amber-400 text-slate-950 font-bold rounded text-[11px] font-mono tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="sm:hidden px-4 pb-3 border-b border-slate-100">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onScrollToCatalog();
            }}
            placeholder="Search smartphones, laptops, earbuds..."
            className="w-full pl-9 pr-8 py-2 text-xs bg-slate-100 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-hidden focus:border-slate-900"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 text-slate-400 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg max-h-[75vh] overflow-y-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Browse Categories
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                'All',
                'Smartphones',
                'Laptops',
                'Headphones & Earbuds',
                'Smartwatches',
                'Gaming Accessories',
                'Other Electronics',
                'Audio & Acoustics',
                'DIY & Prototyping',
                'Measurement Tools',
              ] as CategoryType[]
            ).map((cat) => (
              <button
                key={cat}
                onClick={() => handleNavCategory(cat)}
                className="text-left py-2 px-3 text-xs text-slate-700 hover:bg-slate-100 bg-slate-50 rounded-md font-medium cursor-pointer"
              >
                {cat === 'All' ? 'All Electronics' : cat}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="flex items-center justify-between w-full py-2.5 px-3 text-xs font-semibold text-slate-900 bg-slate-100 rounded-lg cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-700" />
                <span>{currentUser ? `${currentUser.fullName} · Orders` : 'Sign In / My Account'}</span>
              </span>
              <span>&rarr;</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogistics();
              }}
              className="flex items-center justify-between w-full py-2.5 px-3 text-xs font-semibold text-slate-900 bg-amber-50 border border-amber-200 rounded-lg cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-600" />
                <span>Rural Logistics Login Portal</span>
              </span>
              <span className="text-amber-700">Open &rarr;</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
