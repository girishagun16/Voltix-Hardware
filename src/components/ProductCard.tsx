import React, { useState } from 'react';
import { ShoppingBag, Eye, Heart, Star, Check, Scale } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  isCompared: boolean;
  onToggleCompare: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
  isWishlisted,
  onToggleWishlist,
  isCompared,
  onToggleCompare,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      onClick={() => onQuickView(product)}
      className="group relative flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      {/* Visual Image Container */}
      <div className="relative aspect-4/3 bg-[#F4F4F5] overflow-hidden flex items-center justify-center">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-300 ease-out"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500 font-bold">
              {product.brand}
            </span>
            <span className="text-xs text-slate-400 mt-1">{product.category}</span>
          </div>
        )}

        {/* Top-Right Action Icons: Wishlist & Compare */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(product);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isCompared
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'bg-white/85 text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
            title={isCompared ? 'Remove from comparison' : 'Compare product'}
            aria-label={isCompared ? 'Remove from comparison' : 'Compare product'}
          >
            <Scale className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isWishlisted
                ? 'bg-rose-50 text-rose-600 shadow-xs'
                : 'bg-white/85 text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
            title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 stroke-rose-500' : ''}`} />
          </button>
        </div>

        {/* Hover Quick View Button */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2 px-3 text-xs font-semibold bg-white/95 hover:bg-white text-slate-800 rounded-lg shadow-sm backdrop-blur-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details &amp; Specs</span>
          </button>
        </div>
      </div>

      {/* Card Content & Unboxed Metadata */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
            <div className="flex items-center gap-1.5 truncate">
              <span className="font-medium text-slate-700">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{product.category}</span>
            </div>
            {discountPct > 0 && (
              <span className="text-emerald-700 font-semibold font-mono shrink-0">
                Save {discountPct}%
              </span>
            )}
          </div>

          <h3 className="text-base font-semibold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500">
            <div className="flex items-center gap-0.5 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-500" />
              <span className="font-semibold text-slate-800 ml-0.5 font-mono tabular-nums">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{product.reviewsCount} reviews</span>
            <span aria-hidden="true">·</span>
            <span className={product.stockCount <= 10 ? 'text-amber-600 font-medium' : 'text-emerald-700'}>
              {product.stockCount <= 10 ? `Only ${product.stockCount} left` : 'In Stock'}
            </span>
          </div>
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-slate-900 font-mono tabular-nums">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through font-mono tabular-nums">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
