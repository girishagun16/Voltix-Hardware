import React from 'react';
import { X, Scale, ShoppingBag, Trash2, Star } from 'lucide-react';
import { Product } from '../types';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveItem: (product: Product) => void;
  onClearAll: () => void;
  onAddToCart: (product: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearAll,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  // Gather all unique spec keys across selected products
  const allSpecKeys = Array.from(
    new Set(items.flatMap((item) => Object.keys(item.specs)))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6">
      <div
        className="relative bg-white rounded-2xl max-w-6xl w-full shadow-2xl overflow-hidden border border-slate-200 my-4"
        role="dialog"
        aria-modal="true"
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-amber-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Side-by-Side Gadget Comparison ({items.length})
              </h2>
              <p className="text-[11px] text-slate-500">
                Compare pricing, ratings, warranties, and technical specifications
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={onClearAll}
                className="px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-200 cursor-pointer"
              aria-label="Close comparison"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-x-auto">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Scale className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-800">No gadgets selected for comparison</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Click the scale icon on any 2 or more electronics cards in the catalog to compare
                their hardware specs side by side.
              </p>
            </div>
          ) : (
            <table className="w-full min-w-[640px] text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-3 w-44 text-slate-500 font-semibold align-top">
                    Product
                  </th>
                  {items.map((item) => (
                    <th key={item.id} className="text-left py-3 px-4 align-top min-w-[200px]">
                      <div className="space-y-2.5">
                        <div className="relative aspect-4/3 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            onClick={() => onRemoveItem(item)}
                            className="absolute top-2 right-2 p-1.5 bg-white/90 hover:bg-white text-slate-500 hover:text-rose-600 rounded-full shadow-xs cursor-pointer"
                            title="Remove from compare"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-[11px] text-amber-600 font-bold uppercase">
                          {item.brand}
                        </div>
                        <div className="text-sm font-bold text-slate-900 leading-snug">
                          {item.name}
                        </div>
                        <button
                          onClick={() => onAddToCart(item)}
                          className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 px-3 font-semibold text-slate-600">Price</td>
                  {items.map((item) => (
                    <td key={item.id} className="py-3 px-4 font-mono font-bold text-base text-slate-900 tabular-nums">
                      ${item.price.toFixed(2)}
                      {item.originalPrice && (
                        <span className="ml-2 text-xs text-slate-400 line-through font-normal">
                          ${item.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-slate-600">Rating</td>
                  {items.map((item) => (
                    <td key={item.id} className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 font-mono font-bold text-slate-900">
                        <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500" />
                        {item.rating.toFixed(1)} ({item.reviewsCount})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-slate-600">Category</td>
                  {items.map((item) => (
                    <td key={item.id} className="py-3 px-4 text-slate-700">
                      {item.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-slate-600">Availability</td>
                  {items.map((item) => (
                    <td key={item.id} className="py-3 px-4 text-emerald-700 font-semibold">
                      {item.inStock ? `In Stock (${item.stockCount})` : 'Out of Stock'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-slate-600">Warranty</td>
                  {items.map((item) => (
                    <td key={item.id} className="py-3 px-4 text-slate-700">
                      {item.warranty}
                    </td>
                  ))}
                </tr>
                {allSpecKeys.map((specKey) => (
                  <tr key={specKey} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-semibold text-slate-600">{specKey}</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-4 font-mono text-slate-800">
                        {item.specs[specKey] || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
