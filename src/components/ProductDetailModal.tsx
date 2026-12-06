import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  ShoppingBag,
  Star,
  ShieldCheck,
  Check,
  Truck,
  Heart,
  Scale,
  Zap,
  MessageSquarePlus,
  PackageCheck,
} from 'lucide-react';
import { Product, ProductReview } from '../types';
import { PRODUCTS } from '../data/products';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  isCompared: boolean;
  onToggleCompare: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  isCompared,
  onToggleCompare,
  onSelectProduct,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'reviews'>('specs');
  const [added, setAdded] = useState(false);

  // Customer reviews state (supports adding new reviews dynamically)
  const [customReviews, setCustomReviews] = useState<ProductReview[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Frequently bought together selection state
  const [bundleCheckedIds, setBundleCheckedIds] = useState<string[]>([]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    return product.images && product.images.length > 0 ? product.images : [product.image];
  }, [product]);

  // Frequently bought together items (2 complementary accessories/electronics)
  const frequentlyBoughtTogether = useMemo(() => {
    if (!product) return [];
    const candidates = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.category === 'Other Electronics' ||
          p.category === 'Power & Charging' ||
          p.category === 'Headphones & Earbuds') &&
        p.price < 200
    );
    return candidates.slice(0, 2);
  }, [product]);

  // Similar & related products
  const similarProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    if (sameCat.length >= 4) return sameCat.slice(0, 4);
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [product]);

  useEffect(() => {
    if (product) {
      setSelectedImage(galleryImages[0] || product.image);
      setQuantity(1);
      setAdded(false);
      setActiveTab('specs');
      setShowReviewForm(false);
      setBundleCheckedIds(frequentlyBoughtTogether.map((p) => p.id));
    }
  }, [product, galleryImages, frequentlyBoughtTogether]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const savingsAmount =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const baseReviews: ProductReview[] = product.reviews && product.reviews.length > 0
    ? product.reviews
    : [
        {
          id: `${product.id}-default-1`,
          author: 'Jordan Hayes',
          rating: 5,
          date: 'Nov 22, 2026',
          title: 'Exceeded expectations in build quality',
          comment: `Works reliably right out of the box. Packaging from Voltix Hardware was spotless and delivery arrived ahead of schedule.`,
          verifiedPurchase: true,
        },
        {
          id: `${product.id}-default-2`,
          author: 'Ananya Rao',
          rating: 4,
          date: 'Nov 09, 2026',
          title: 'Great value for performance',
          comment: `Solid specifications for the price point. Highly recommend if you want dependable everyday electronics.`,
          verifiedPurchase: true,
        },
      ];

  const allReviews = [...customReviews, ...baseReviews];

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleBuyNow = () => {
    onBuyNow(product, quantity);
    onClose();
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      date: 'Just now',
      title: reviewTitle.trim() || 'Verified Customer Review',
      comment: reviewComment.trim(),
      verifiedPurchase: true,
    };
    setCustomReviews((prev) => [newRev, ...prev]);
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  const bundleProductsSelected = frequentlyBoughtTogether.filter((p) =>
    bundleCheckedIds.includes(p.id)
  );
  const bundleTotal =
    product.price + bundleProductsSelected.reduce((sum, p) => sum + p.price, 0);

  const handleAddBundle = () => {
    onAddToCart(product, 1);
    bundleProductsSelected.forEach((p) => onAddToCart(p, 1));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xs flex items-start justify-center p-2 sm:p-6">
      <div
        className="relative bg-white rounded-2xl max-w-5xl w-full shadow-2xl overflow-hidden border border-slate-200 my-4"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-500 flex items-center gap-2 truncate">
            <span className="font-semibold text-slate-900">{product.brand}</span>
            <span aria-hidden="true">/</span>
            <span>{product.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-700 truncate font-medium">{product.name}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-10">
          {/* MAIN TWO-COLUMN PRODUCT VIEW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Multi-Image Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-4/3 bg-[#F4F4F5] rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center">
                <img
                  src={selectedImage || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Thumbnail Gallery */}
              {galleryImages.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                        selectedImage === imgUrl
                          ? 'border-slate-900 shadow-xs'
                          : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Warranty & Dispatch Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Warranty Included</div>
                    <div className="text-slate-500">{product.warranty}</div>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5 text-xs">
                  <Truck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900">Delivery Info</div>
                    <div className="text-slate-500">
                      {product.deliveryInfo || 'Free Express Delivery · 1–3 days'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contiguous Purchase Module */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-bold text-amber-600 uppercase tracking-wider">
                    {product.brand}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.category}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  {product.name}
                </h1>

                {/* Ratings & Availability */}
                <div className="flex items-center flex-wrap gap-3 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                    <span className="font-bold text-slate-900 font-mono">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className="underline hover:text-slate-900 cursor-pointer"
                  >
                    {allReviews.length} customer reviews
                  </button>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-semibold flex items-center gap-1 ${
                      product.inStock ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    <PackageCheck className="w-3.5 h-3.5" />
                    {product.inStock
                      ? `In Stock (${product.stockCount} ready to ship)`
                      : 'Temporarily Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Pricing & Discount Module */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between flex-wrap gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-black text-slate-900 font-mono tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base text-slate-400 line-through font-mono tabular-nums">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  {discountPct > 0 && (
                    <div className="text-xs font-semibold text-emerald-700">
                      You save ${savingsAmount.toFixed(2)} ({discountPct}% off MSRP)
                    </div>
                  )}
                </div>

                <div className="text-right text-[11px] text-slate-500">
                  <div>Tax calculated at checkout</div>
                  <div className="font-medium text-slate-700">Extra 10% off with code VOLT10</div>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

              {/* Quantity & Purchase CTAs */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white h-12">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 h-full text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-4 font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                      className="px-3.5 h-full text-slate-700 hover:bg-slate-100 font-bold cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 h-12 px-5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart · ${(product.price * quantity).toFixed(2)}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={handleBuyNow}
                    className="sm:col-span-1 h-11 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Buy Now</span>
                  </button>

                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`h-11 px-4 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isWishlisted
                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 stroke-rose-500' : ''}`} />
                    <span>{isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                  </button>

                  <button
                    onClick={() => onToggleCompare(product)}
                    className={`h-11 px-4 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isCompared
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Scale className="w-4 h-4" />
                    <span>{isCompared ? 'In Compare List' : 'Compare Specs'}</span>
                  </button>
                </div>
              </div>

              {/* Tab Switcher: Specs / Features / Reviews */}
              <div className="pt-2">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl max-w-fit">
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'specs'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Technical Specs
                  </button>
                  <button
                    onClick={() => setActiveTab('features')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'features'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Key Features
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      activeTab === 'reviews'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Customer Reviews ({allReviews.length})
                  </button>
                </div>

                <div className="mt-3 text-xs">
                  {activeTab === 'specs' && (
                    <div className="space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div
                          key={key}
                          className="flex justify-between gap-4 py-1.5 border-b border-slate-200/60 last:border-0"
                        >
                          <span className="text-slate-500 font-medium">{key}</span>
                          <span className="text-slate-900 font-mono text-right">{val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'features' && (
                    <ul className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === 'reviews' && (
                    <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold font-mono text-slate-900">
                            {product.rating.toFixed(1)} / 5.0
                          </span>
                          <span className="text-slate-500">({allReviews.length} reviews)</span>
                        </div>
                        <button
                          onClick={() => setShowReviewForm(!showReviewForm)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                        >
                          <MessageSquarePlus className="w-3.5 h-3.5" />
                          <span>Write a Review</span>
                        </button>
                      </div>

                      {showReviewForm && (
                        <form onSubmit={handleSubmitReview} className="bg-white p-3.5 rounded-lg border border-slate-200 space-y-2.5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              required
                              value={reviewAuthor}
                              onChange={(e) => setReviewAuthor(e.target.value)}
                              placeholder="Your name *"
                              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                            />
                            <select
                              value={reviewRating}
                              onChange={(e) => setReviewRating(Number(e.target.value))}
                              className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                            >
                              <option value={5}>5 Stars — Excellent</option>
                              <option value={4}>4 Stars — Very Good</option>
                              <option value={3}>3 Stars — Good</option>
                              <option value={2}>2 Stars — Fair</option>
                              <option value={1}>1 Star — Poor</option>
                            </select>
                          </div>
                          <input
                            type="text"
                            value={reviewTitle}
                            onChange={(e) => setReviewTitle(e.target.value)}
                            placeholder="Review headline"
                            className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                          />
                          <textarea
                            required
                            rows={2}
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            placeholder="Share your experience with this device *"
                            className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                          />
                          <button
                            type="submit"
                            className="px-4 py-1.5 bg-slate-900 text-white font-semibold rounded-lg text-xs cursor-pointer"
                          >
                            Post Review
                          </button>
                        </form>
                      )}

                      <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                        {allReviews.map((rev) => (
                          <div key={rev.id} className="bg-white p-3 rounded-lg border border-slate-200/70 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-900">{rev.title}</span>
                              <span className="font-mono text-amber-600 font-bold">{rev.rating}.0 ★</span>
                            </div>
                            <p className="text-slate-600">{rev.comment}</p>
                            <div className="text-[11px] text-slate-400">
                              {rev.author} · {rev.date} {rev.verifiedPurchase ? '· Verified Buyer' : ''}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* FREQUENTLY BOUGHT TOGETHER BUNDLE */}
          {frequentlyBoughtTogether.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-4">
                Frequently Bought Together
              </h3>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Current item */}
                  <div className="flex items-center gap-2.5 bg-white p-2.5 rounded-lg border border-slate-200 max-w-[210px]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-slate-900 truncate">
                        {product.name}
                      </div>
                      <div className="text-xs font-mono font-bold text-slate-800">
                        ${product.price.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {frequentlyBoughtTogether.map((addon) => {
                    const checked = bundleCheckedIds.includes(addon.id);
                    return (
                      <React.Fragment key={addon.id}>
                        <span className="text-slate-400 font-bold">+</span>
                        <label
                          className={`flex items-center gap-2.5 p-2.5 rounded-lg border max-w-[230px] cursor-pointer transition-colors ${
                            checked
                              ? 'bg-white border-slate-900 shadow-xs'
                              : 'bg-white/50 border-slate-200 opacity-70'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setBundleCheckedIds((prev) => [...prev, addon.id]);
                              } else {
                                setBundleCheckedIds((prev) =>
                                  prev.filter((id) => id !== addon.id)
                                );
                              }
                            }}
                            className="rounded border-slate-300 text-slate-900"
                          />
                          <img
                            src={addon.image}
                            alt={addon.name}
                            className="w-12 h-12 object-cover rounded shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-900 truncate">
                              {addon.name}
                            </div>
                            <div className="text-xs font-mono font-bold text-slate-800">
                              ${addon.price.toFixed(2)}
                            </div>
                          </div>
                        </label>
                      </React.Fragment>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-2 shrink-0">
                  <div className="text-xs text-slate-600">
                    Bundle Total ({1 + bundleProductsSelected.length} items):{' '}
                    <strong className="text-lg font-mono text-slate-900 tabular-nums">
                      ${bundleTotal.toFixed(2)}
                    </strong>
                  </div>
                  <button
                    onClick={handleAddBundle}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Add Bundle to Cart
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SIMILAR & RELATED PRODUCTS */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4">
              Similar &amp; Related Recommendations
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {similarProducts.map((sim) => (
                <button
                  key={sim.id}
                  onClick={() => onSelectProduct(sim)}
                  className="bg-white border border-slate-200 rounded-xl p-3 text-left hover:border-slate-300 hover:shadow-xs transition-all cursor-pointer flex flex-col gap-2"
                >
                  <img
                    src={sim.image}
                    alt={sim.name}
                    className="w-full aspect-4/3 object-cover rounded-lg bg-slate-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-[11px] text-slate-500">{sim.brand}</div>
                  <div className="text-xs font-semibold text-slate-900 line-clamp-1">
                    {sim.name}
                  </div>
                  <div className="text-xs font-mono font-bold text-slate-900 tabular-nums">
                    ${sim.price.toFixed(2)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
