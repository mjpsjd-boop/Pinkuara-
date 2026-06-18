import React from 'react';
import { Heart, X, Trash2, ShoppingBag, Eye, Star } from 'lucide-react';
import { Product } from '../types';

interface WishlistModalProps {
  wishlist: Product[];
  onClose: () => void;
  onRemoveFromWishlist: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product, options: Record<string, string>) => void;
}

export default function WishlistModal({
  wishlist,
  onClose,
  onRemoveFromWishlist,
  onSelectProduct,
  onAddToCart
}: WishlistModalProps) {
  
  const handleMoveToCart = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultOptions: Record<string, string> = {};
    p.options.forEach(opt => {
      if (opt.type === 'select' && opt.values && opt.values.length > 0) {
        defaultOptions[opt.name] = opt.values[0];
      } else {
        defaultOptions[opt.name] = '';
      }
    });
    // Add to cart
    onAddToCart(p, defaultOptions);
    // Remove from wishlist
    onRemoveFromWishlist(p);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex justify-center items-center p-4">
      <div className="bg-[#faf9f6] w-full max-w-md rounded-3xl overflow-hidden border border-rose-100 shadow-2xl flex flex-col max-h-[80vh] animate-scaleUp">
        
        {/* Wishlist Header */}
        <div className="p-5 border-b border-rose-100/60 flex items-center justify-between bg-white">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h3 className="font-serif text-lg font-black text-stone-900">
              My Romantic Wishlist
            </h3>
            <span className="bg-rose-50 text-rose-600 text-xs font-bold px-2 py-0.5 rounded-full border border-rose-100">
              {wishlist.length} Items saved
            </span>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-50 rounded-full transition-transform active:scale-90"
            title="Close wishlist"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Wishlist Items List Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          
          {wishlist.length === 0 ? (
            <div className="text-center py-12 space-y-4 bg-white rounded-2xl border border-stone-100/80 p-6">
              <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-400 mx-auto flex items-center justify-center animate-pulse">
                <Heart className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-serif text-base font-bold text-stone-900">Your Heart List is Empty</h4>
                <p className="text-stone-500 text-xs mt-1 leading-relaxed max-w-xs mx-auto">
                  Click the delicate rose-colored hearts on any of our preserved rose collections to save your favorite luxury gifts here.
                </p>
              </div>
              <button
                onClick={onClose}
                className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs px-6 py-3 rounded-xl transition duration-200 active:scale-95 shadow-sm uppercase tracking-wider"
              >
                Browse Eternal Gifts Now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {wishlist.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => { onSelectProduct(item); onClose(); }}
                  className="bg-white border border-stone-100 p-3 rounded-2xl flex items-center justify-between hover:border-rose-200 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-50 border border-stone-100 relative">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      {item.salePercentage > 0 && (
                        <span className="absolute bottom-0 right-0 bg-red-500 text-[8px] font-black text-white px-1 rounded-tl-lg">
                          -{item.salePercentage}%
                        </span>
                      )}
                    </div>
                    <div>
                      <h4 className="font-serif text-xs font-bold text-stone-850 line-clamp-1 group-hover:text-rose-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-[10px] uppercase font-semibold text-stone-400">
                        {item.category.replace('-', ' ')}
                      </p>
                      
                      {/* Rating stars banner */}
                      <div className="flex items-center space-x-0.5 mt-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-[9px] text-stone-500 font-bold">{item.rating}</span>
                      </div>

                      {/* Prices row */}
                      <div className="flex items-baseline space-x-1.5 mt-1">
                        <span className="text-xs font-black text-stone-950">${item.price.toFixed(2)}</span>
                        {item.originalPrice > item.price && (
                          <span className="text-[9px] text-stone-400 line-through">${item.originalPrice.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons column */}
                  <div className="flex flex-col space-y-1.5 items-end justify-center pl-2">
                    <button
                      onClick={(e) => handleMoveToCart(item, e)}
                      className="bg-rose-500 hover:bg-rose-600 text-white p-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 shadow-xs hover:shadow-sm active:scale-95 transition"
                      title="Move from wishlist directly to bag"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onRemoveFromWishlist(item); }}
                      className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition"
                      title="Remove from favorites"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Wishlist dynamic shipping banner */}
        <div className="bg-stone-50 text-center py-3 text-[10px] text-stone-550 border-t border-rose-100/60 font-semibold">
          🎁 All wishlisted gifts include premium gold line ribbons &amp; envelopes.
        </div>

      </div>
    </div>
  );
}
