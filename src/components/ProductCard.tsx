import React from 'react';
import { Star, Shield, Eye, ShoppingCart, Tag, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, options: Record<string, string>) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onSelect, 
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist
}) => {
  // Simple helper to render star icons
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <Star className="w-3.5 h-3.5 text-stone-200" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-stone-200" />);
      }
    }
    return stars;
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Use default values for any select options
    const defaultOptions: Record<string, string> = {};
    product.options.forEach(opt => {
      if (opt.type === 'select' && opt.values && opt.values.length > 0) {
        defaultOptions[opt.name] = opt.values[0];
      } else {
        defaultOptions[opt.name] = '';
      }
    });
    onAddToCart(product, defaultOptions);
  };

  return (
    <div 
      onClick={() => onSelect(product)}
      className="group bg-white rounded-2xl overflow-hidden border border-rose-50 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col h-full transform hover:-translate-y-1 relative"
    >
      {/* Sale / Best percentage Badge */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {product.salePercentage > 0 && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center space-x-1 uppercase tracking-wider shadow-xs">
            <Tag className="w-3 h-3 animate-pulse" />
            <span>{product.salePercentage}% OFF</span>
          </span>
        )}
        {product.reviewCount > 200 && (
          <span className="bg-stone-900 text-amber-300 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Bestseller
          </span>
        )}
      </div>

      {/* Floating wishlist toggle heart on top right */}
      {onToggleWishlist && (
        <button
          onClick={(e) => onToggleWishlist(product, e)}
          className="absolute top-3 right-3 z-20 p-2.5 rounded-full bg-white/95 backdrop-blur-xs border border-rose-100/80 hover:border-rose-300 shadow-md transition-transform duration-200 hover:scale-105 active:scale-90 group/heart"
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <Heart 
            className={`w-4 h-4 transition-all duration-200 ${
              isWishlisted 
                ? 'text-rose-500 fill-rose-500 scale-105' 
                : 'text-stone-400 group-hover/heart:text-rose-500 group-hover/heart:scale-105'
            }`} 
          />
        </button>
      )}

      {/* Product Image Wrapper */}
      <div className="relative aspect-square overflow-hidden bg-stone-50">
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        
        {/* Hover Action Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onSelect(product); }}
            className="flex-1 bg-white hover:bg-stone-100 text-stone-900 text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition active:scale-95 shadow-sm"
          >
            <Eye className="w-3.5 h-3.5 text-stone-600" />
            <span>Customize Buy</span>
          </button>
        </div>
      </div>

      {/* Card Information */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Category & Status */}
        <div className="flex items-center justify-between text-[11px] text-stone-400 font-medium mb-1 uppercase tracking-wide">
          <span>{product.category.replace('-', ' ')}</span>
          {product.inStock <= 50 ? (
            <span className="text-amber-650 font-bold">Only {product.inStock} Left!</span>
          ) : (
            <span className="text-green-600">In Stock</span>
          )}
        </div>

        {/* Product Title */}
        <h3 className="font-serif text-[15px] font-semibold text-stone-850 line-clamp-2 md:group-hover:text-rose-600 transition-colors mb-2 min-h-10 leading-tight">
          {product.title}
        </h3>

        {/* Rating and count */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex space-x-0.5">
            {renderStars(product.rating)}
          </div>
          <span className="text-xs text-stone-400 font-medium">({product.reviewCount})</span>
        </div>

        {/* Prices & Actions spacer */}
        <div className="mt-auto pt-3 border-t border-rose-50 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-baseline space-x-2">
              <span className="text-lg font-bold text-stone-900">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
              )}
            </div>
            <span className="text-[10px] text-green-600 font-semibold uppercase tracking-wider mt-0.5">
              Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')} (50%)
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            className="p-2.5 rounded-full bg-rose-50 hover:bg-rose-500 hover:text-white text-rose-600 transition-all duration-300 shadow-xs border border-rose-100 hover:border-rose-500 active:scale-90"
            title="Add instantly to basket"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Free Delivery Promo ribbon at bottom of card */}
      <div className="bg-stone-50 text-[10px] text-stone-550 border-t border-stone-100 py-1 px-4 flex items-center justify-center space-x-1 group-hover:bg-rose-50/50 transition-colors">
        <Shield className="w-3 h-3 text-rose-450" />
        <span>Free Priority Insured Shipping Included</span>
      </div>
    </div>
  );
};

export default ProductCard;
