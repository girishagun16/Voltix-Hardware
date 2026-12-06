import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Star, ShieldCheck, Check, Truck } from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'features'>('specs');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-slate-800 bg-white/80 hover:bg-white rounded-full transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image Panel */}
          <div className="bg-[#F4F4F5] p-6 flex flex-col items-center justify-center relative min-h-[300px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-72 w-full object-cover rounded-xl shadow-xs"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{product.warranty}</span>
            </div>
          </div>

          {/* Product Info & Purchase Module */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">{product.brand}</span>
                <span aria-hidden="true">·</span>
                <span>{product.category}</span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 leading-snug">{product.name}</h2>

              {/* Rating & Stock */}
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                  <span className="font-bold text-slate-900 font-mono">{product.rating}</span>
                </div>
                <span aria-hidden="true">·</span>
                <span>{product.reviewsCount} customer reviews</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-medium">In Stock ({product.stockCount})</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 pt-2">
                <span className="text-2xl font-black text-slate-900 font-mono tabular-nums">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-slate-400 line-through font-mono tabular-nums">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

              {/* Tab Selector (Specs vs Features) */}
              <div className="pt-2">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg max-w-fit">
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      activeTab === 'specs'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Technical Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab('features')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      activeTab === 'features'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Key Features
                  </button>
                </div>

                <div className="mt-3 text-xs">
                  {activeTab === 'specs' ? (
                    <div className="space-y-1.5 bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between py-1 border-b border-slate-200/50 last:border-0">
                          <span className="text-slate-500 font-medium">{key}</span>
                          <span className="text-slate-800 font-mono text-right">{val}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                      {product.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-amber-500 font-bold">&bull;</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Quantity Stepper and Add To Cart */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-slate-600 hover:bg-slate-100 font-bold cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-mono text-sm font-semibold text-slate-800 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="px-3 py-2 text-slate-600 hover:bg-slate-100 font-bold cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3 px-5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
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
                      <span>Add to Cart &bull; ${(product.price * quantity).toFixed(2)}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <Truck className="w-3.5 h-3.5 text-slate-400" />
                <span>Orders dispatch within 24 hours &bull; Standard &amp; Express delivery options</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
