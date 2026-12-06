import React, { useState } from 'react';
import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Gamepad2,
  Cpu,
  Monitor,
  Wrench,
  ArrowRight,
  Tag,
  TrendingUp,
  Award,
  Sparkles,
  Mail,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { CategoryType, Product } from '../types';
import { PRODUCTS, TOP_BRANDS } from '../data/products';

interface HomepageSectionsProps {
  onSelectCategory: (cat: CategoryType) => void;
  onSelectBrand: (brand: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  recentlyViewed: Product[];
}

const SHOP_CATEGORIES: {
  category: CategoryType;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    category: 'Smartphones',
    label: 'Smartphones',
    desc: 'iPhone 16, S25, OnePlus 13',
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    category: 'Laptops',
    label: 'Laptops',
    desc: 'MacBook M4, HP, Dell, ASUS',
    icon: <Laptop className="w-5 h-5" />,
  },
  {
    category: 'Headphones & Earbuds',
    label: 'Headphones & Earbuds',
    desc: 'AirPods Pro, Sony XM5, JBL',
    icon: <Headphones className="w-5 h-5" />,
  },
  {
    category: 'Smartwatches',
    label: 'Smartwatches',
    desc: 'Apple Watch, Galaxy, Amazfit',
    icon: <Watch className="w-5 h-5" />,
  },
  {
    category: 'Gaming Accessories',
    label: 'Gaming Gear',
    desc: 'Keyboards, Mice, Controllers',
    icon: <Gamepad2 className="w-5 h-5" />,
  },
  {
    category: 'Other Electronics',
    label: 'TVs, Tablets & SSDs',
    desc: 'Cameras, Routers, Power Banks',
    icon: <Monitor className="w-5 h-5" />,
  },
  {
    category: 'DIY & Prototyping',
    label: 'DIY & MCUs',
    desc: 'ESP32-S3, Soldering Pens',
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    category: 'Measurement Tools',
    label: 'Bench Tools',
    desc: 'True-RMS Multimeters',
    icon: <Wrench className="w-5 h-5" />,
  },
];

export const HomepageSections: React.FC<HomepageSectionsProps> = ({
  onSelectCategory,
  onSelectBrand,
  onSelectProduct,
  onAddToCart,
  recentlyViewed,
}) => {
  const [spotlightTab, setSpotlightTab] = useState<
    'featured' | 'trending' | 'bestsellers' | 'new' | 'recommended'
  >('featured');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const todaysDeals = PRODUCTS.filter((p) => p.isTodaysDeal).slice(0, 4);

  const spotlightProducts = (() => {
    switch (spotlightTab) {
      case 'trending':
        return PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
      case 'bestsellers':
        return PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
      case 'new':
        return PRODUCTS.filter((p) => p.isNew).slice(0, 4);
      case 'recommended':
        return PRODUCTS.filter((p) => p.rating >= 4.8).slice(2, 6);
      default:
        return PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
    }
  })();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-14 sm:space-y-16 pt-10 sm:pt-12">
      {/* 1. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-1">
              Departments
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Shop by Category</h2>
          </div>
          <button
            onClick={() => onSelectCategory('All')}
            className="text-xs font-semibold text-slate-700 hover:text-amber-600 flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SHOP_CATEGORIES.map((item) => {
            const count = PRODUCTS.filter((p) => p.category === item.category).length;
            return (
              <button
                key={item.category}
                onClick={() => onSelectCategory(item.category)}
                className="group bg-white hover:bg-slate-900 border border-slate-200 hover:border-slate-900 rounded-xl p-3.5 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-slate-800 text-slate-700 group-hover:text-amber-400 flex items-center justify-center transition-colors">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 group-hover:text-white leading-snug">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500 group-hover:text-slate-300 mt-0.5 line-clamp-1">
                    {count} items
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. PROMOTIONAL BANNERS ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Banner 1: Big Gadget Deals – Save More */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                <Tag className="w-3.5 h-3.5" />
                <span>Special Discounts</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Big Gadget Deals – Save More
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
                Save up to 35% on OLED gaming monitors, Galaxy S25 flagships, and ANC wireless audio.
                Apply code <strong className="font-mono text-slate-900">VOLT10</strong> at checkout.
              </p>
            </div>
            <div>
              <button
                onClick={() => onSelectCategory('Headphones & Earbuds')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                <span>Shop Audio Deals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Banner 2: Discover the Latest Technology */}
          <div className="bg-[#0F172A] text-white border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>2026 Releases</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                Discover the Latest Technology
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
                Explore M4 MacBooks, Snapdragon 8 Elite smartphones, and Series 10 titanium smartwatches
                ready for same-day bench dispatch.
              </p>
            </div>
            <div>
              <button
                onClick={() => onSelectCategory('Laptops')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                <span>Explore New Laptops</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TODAY'S DEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-600 uppercase tracking-wider mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Limited Time Markdowns</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Today&apos;s Deals</h2>
          </div>
          <button
            onClick={() => onSelectCategory('All')}
            className="text-xs font-semibold text-slate-700 hover:text-amber-600 flex items-center gap-1 cursor-pointer"
          >
            <span>All Deals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {todaysDeals.map((product) => {
            const pct = product.originalPrice
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 0;
            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="aspect-4/3 bg-[#F4F4F5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-104 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">{product.brand}</span>
                    {pct > 0 && (
                      <span className="font-mono font-bold text-rose-600">-{pct}% OFF</span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono font-bold text-base text-slate-900 tabular-nums">
                        ${product.price.toFixed(0)}
                      </span>
                      {product.originalPrice && (
                        <span className="font-mono text-xs text-slate-400 line-through tabular-nums">
                          ${product.originalPrice.toFixed(0)}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. CURATED SHOWCASE: FEATURED / TRENDING / BEST-SELLING / NEW ARRIVALS / RECOMMENDED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-1">
              Curated Collections
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Trending, Best Sellers &amp; New Arrivals
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full">
            {(
              [
                { id: 'featured', label: 'Featured', icon: <Sparkles className="w-3.5 h-3.5" /> },
                { id: 'trending', label: 'Trending Gadgets', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                { id: 'bestsellers', label: 'Best-Selling', icon: <Award className="w-3.5 h-3.5" /> },
                { id: 'new', label: 'New Arrivals', icon: <Tag className="w-3.5 h-3.5" /> },
                { id: 'recommended', label: 'Recommended', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSpotlightTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                  spotlightTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {spotlightProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-4/3 bg-[#F4F4F5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-104 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="p-4 space-y-2">
                <div className="text-xs text-slate-500">
                  {product.brand} · {product.category}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="font-mono font-bold text-base text-slate-900 tabular-nums">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product);
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TOP ELECTRONICS BRANDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Top Electronics Brands</h2>
              <p className="text-xs text-slate-500">
                Select any authorized manufacturer to filter the catalog instantly.
              </p>
            </div>
            <button
              onClick={() => onSelectBrand('All')}
              className="text-xs font-semibold text-amber-600 hover:text-amber-700 cursor-pointer text-left"
            >
              Show All Brands &rarr;
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {TOP_BRANDS.map((brand) => (
              <button
                key={brand}
                onClick={() => onSelectBrand(brand)}
                className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-lg transition-colors cursor-pointer"
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RECENTLY VIEWED PRODUCTS */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">Recently Viewed Products</h2>
            <p className="text-xs text-slate-500">Pick up right where you left off</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {recentlyViewed.slice(0, 5).map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectProduct(item)}
                className="bg-white border border-slate-200 rounded-xl p-3 text-left hover:border-slate-300 hover:shadow-xs transition-all cursor-pointer flex flex-col gap-2"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-4/3 object-cover rounded-lg bg-slate-100"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs font-semibold text-slate-900 line-clamp-1">{item.name}</div>
                <div className="text-xs font-mono font-bold text-slate-700 tabular-nums">
                  ${item.price.toFixed(2)}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 7. NEWSLETTER SUBSCRIPTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
              <Mail className="w-3.5 h-3.5" />
              <span>Tech Dispatch Newsletter</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Get weekly drop alerts &amp; member-only coupon codes
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              No spam. Receive firmware release notes, flash electronics restocks, and early access to
              hardware launches.
            </p>
          </div>

          {newsletterSubscribed ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-5 py-4 rounded-xl text-xs font-semibold flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                Subscribed! Use welcome code <strong className="font-mono">VOLT10</strong> for 10% off your cart.
              </span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                aria-label="Email address for newsletter"
                className="px-4 py-3 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl min-w-[260px] text-slate-900 focus:outline-hidden focus:border-slate-900"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
