import React from 'react';
import { LayoutGrid, Search, User, Heart, ShoppingBag } from 'lucide-react';

interface BottomNavbarProps {
  activeTab: 'shop' | 'track' | 'admin' | 'reviews';
  setActiveTab: (tab: 'shop' | 'track' | 'admin' | 'reviews') => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
}

export default function BottomNavbar({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist
}: BottomNavbarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-stone-200/80 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] pb-safe">
      <div className="max-w-lg mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* 1. Shop tab anchor */}
        <button
          onClick={() => {
            setActiveTab('shop');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center group cursor-pointer transition-transform active:scale-95`}
          id="btn_bottom_shop"
        >
          <div className="relative">
            <LayoutGrid 
              className={`w-5 h-5 transition-colors duration-250 ${
                activeTab === 'shop' 
                  ? 'text-rose-600 fill-rose-50' 
                  : 'text-stone-700 group-hover:text-stone-900'
              }`} 
            />
          </div>
          <span 
            className={`text-[10px] mt-1 font-semibold tracking-wide transition-colors ${
              activeTab === 'shop' 
                ? 'text-rose-600 font-extrabold' 
                : 'text-stone-500 group-hover:text-stone-800'
            }`}
          >
            Shop
          </span>
        </button>

        {/* 2. Search button (opens Search Sheet) */}
        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-center group cursor-pointer transition-transform active:scale-95"
          id="btn_bottom_search"
        >
          <Search className="w-5 h-5 text-stone-700 group-hover:text-stone-900" />
          <span className="text-[10px] mt-1 font-semibold tracking-wide text-stone-500 group-hover:text-stone-800">
            Search
          </span>
        </button>

        {/* 3. Account button (opens Account / Orders Profile Panel) */}
        <button
          onClick={onOpenAccount}
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-center group cursor-pointer transition-transform active:scale-95"
          id="btn_bottom_account"
        >
          <User className="w-5 h-5 text-stone-700 group-hover:text-stone-900" />
          <span className="text-[10px] mt-1 font-semibold tracking-wide text-stone-500 group-hover:text-stone-800">
            Account
          </span>
        </button>

        {/* 4. Wishlist button (opens Wishlist drawer/panel) */}
        <button
          onClick={onOpenWishlist}
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-center group cursor-pointer transition-all relative active:scale-95"
          id="btn_bottom_wishlist"
        >
          <div className="relative">
            <Heart 
              className={`w-5 h-5 text-stone-700 group-hover:text-stone-900 group-hover:fill-rose-50 transition-colors duration-250`} 
            />
            {/* Red circle star-wishlist badge count, matching screenshot strictly */}
            <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-1 ring-white">
              {wishlistCount}
            </span>
          </div>
          <span className="text-[10px] mt-1 font-semibold tracking-wide text-stone-500 group-hover:text-stone-800">
            Wishlist
          </span>
        </button>

        {/* 5. Cart button (opens existing cart drawer) */}
        <button
          onClick={onOpenCart}
          className="flex flex-col items-center justify-center flex-1 h-full py-1 text-center group cursor-pointer transition-all relative active:scale-95"
          id="btn_bottom_cart"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-stone-700 group-hover:text-stone-900" />
            {/* Red circle cart badge count, matching screenshot strictly */}
            <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-1 ring-white">
              {cartCount}
            </span>
          </div>
          <span className="text-[10px] mt-1 font-semibold tracking-wide text-stone-500 group-hover:text-stone-800">
            Cart
          </span>
        </button>

      </div>
    </div>
  );
}
