import React, { useState } from 'react';
import { X, Trash2, Tag, ShieldCheck, ShoppingCart, Percent, AlertCircle } from 'lucide-react';
import { Product, Coupon } from '../types';

interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions: Record<string, string>;
}

interface CartDrawerProps {
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  activeCoupons: Coupon[];
  onApplyCoupon: (code: string) => void;
  appliedCoupon: Coupon | null;
  onTriggerCheckout: () => void;
}

export default function CartDrawer({
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  activeCoupons,
  onApplyCoupon,
  appliedCoupon,
  onTriggerCheckout
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);

  // Calculate costs
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
  
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = (subtotal * appliedCoupon.discountValue) / 100;
    } else {
      // Check minPurchase
      if (!appliedCoupon.minPurchase || subtotal >= appliedCoupon.minPurchase) {
        discountAmount = appliedCoupon.discountValue;
      }
    }
  }

  const shippingCost = subtotal > 1500 ? 0 : 99;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess(false);

    if (!couponInput.trim()) return;

    const found = activeCoupons.find(
      c => c.code.toUpperCase() === couponInput.trim().toUpperCase() && c.isActive
    );

    if (found) {
      if (found.minPurchase && subtotal < found.minPurchase) {
        setCouponError(`Min purchase of ₹${found.minPurchase.toLocaleString('en-IN')} needed for this coupon!`);
      } else {
        onApplyCoupon(found.code);
        setCouponSuccess(true);
        setCouponInput('');
      }
    } else {
      setCouponError('Invalid or expired coupon code!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex justify-end">
      {/* Click outside backdrop close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl animate-slideLeft">
        
        {/* Header drawer */}
        <div className="p-6 border-b border-rose-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5 text-rose-500" />
            <h3 className="font-serif text-lg font-bold text-stone-900">Your Gift Basket</h3>
            <span className="bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((total, item) => total + item.quantity, 0)} Items
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-stone-700 hover:bg-stone-50 rounded-full transition border border-stone-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic products list area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-450 border border-rose-100">
                <ShoppingCart className="w-7 h-7" />
              </div>
              <p className="font-serif text-md font-semibold text-stone-850">Your basket is currently empty.</p>
              <p className="text-stone-400 text-xs max-w-xs">
                Select your favorite rotating rose jewelry box or couple rings set to begin crafting your personalized romance gift.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold shadow-xs transition"
              >
                Start Shop Exploration
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div 
                key={idx}
                className="bg-stone-50 rounded-2xl p-4 border border-rose-50/70 relative hover:border-rose-100/100 transition-colors flex space-x-3 group"
              >
                {/* Thumb image */}
                <div className="w-20 h-20 bg-white border border-stone-150 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Meta details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-[13px] font-bold text-stone-900 leading-snug line-clamp-1">
                      {item.product.title}
                    </h4>
                    
                    {/* Render customized options selected */}
                    {Object.entries(item.selectedOptions).map(([optName, optVal]) => {
                      if (!optVal) return null;
                      return (
                        <span key={optName} className="block text-[10px] text-stone-500 font-medium leading-relaxed">
                          • <strong className="text-stone-700">{optName}:</strong> {optVal}
                        </span>
                      );
                    })}
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    {/* Quantity selectors */}
                    <div className="flex items-center space-x-2 border border-stone-200 bg-white rounded-lg p-1">
                      <button
                        onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                        className="px-1.5 py-0.5 text-xs text-stone-550 hover:bg-stone-50 rounded font-semibold"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-stone-800 px-1">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        className="px-1.5 py-0.5 text-xs text-stone-550 hover:bg-stone-50 rounded font-semibold"
                      >
                        +
                      </button>
                    </div>

                    {/* Unit Total Price */}
                    <span className="text-xs font-bold text-stone-900">
                      ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Remove trash item */}
                <button
                  onClick={() => onRemoveItem(idx)}
                  className="absolute top-3 right-3 text-stone-400 hover:text-red-500 opacity-60 group-hover:opacity-100 p-1 rounded-full hover:bg-red-50 transition"
                  title="Remove product"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer actions and promo codes calculations */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-rose-100 bg-stone-50/50">
            
            {/* Promo coupon form input */}
            <form onSubmit={handleApplyCouponSubmit} className="mb-4">
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-2.5 w-4 h-4 text-stone-450" />
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-stone-200 bg-white rounded-xl text-xs uppercase font-semibold tracking-wide focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  Apply Code
                </button>
              </div>
              
              {/* Promo error/success indicator banners */}
              {couponError && (
                <div className="mt-1.5 text-[11px] text-red-600 font-medium flex items-center">
                  <AlertCircle className="w-3.5 h-3.5 mr-1" />
                  {couponError}
                </div>
              )}
              {couponSuccess && (
                <div className="mt-1.5 text-[11px] text-green-700 font-medium flex items-center">
                  <Percent className="w-3.5 h-3.5 mr-1 text-green-600" />
                  Promotion code successfully registered!
                </div>
              )}
            </form>

            {/* Calculations summaries */}
            <div className="space-y-2 border-b border-rose-100/60 pb-4 mb-4 text-xs font-medium text-stone-600">
              <div className="flex justify-between">
                <span>Cart Subtotal</span>
                <span className="text-stone-900 font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              
              {appliedCoupon && (
                <div className="flex justify-between text-green-650 bg-green-50 px-2 py-1 rounded">
                  <span className="flex items-center">
                    🏷️ Promo applied ({appliedCoupon.code})
                  </span>
                  <span className="font-bold">-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Insured Secure Priority Shipping</span>
                {shippingCost === 0 ? (
                  <span className="text-green-600 font-semibold bg-green-50 px-1.5 rounded text-[10px] uppercase">FREE</span>
                ) : (
                  <span className="text-stone-900">₹{shippingCost.toLocaleString('en-IN')}</span>
                )}
              </div>

              {shippingCost > 0 && (
                <p className="text-[10px] text-stone-400 text-right">
                  Add <strong className="text-stone-500">₹{(1500 - subtotal).toLocaleString('en-IN')}</strong> more for FREE Shipping!
                </p>
              )}
            </div>

            <div className="flex justify-between items-baseline mb-6">
              <span className="font-serif text-sm font-bold text-stone-900">Final Grand Total</span>
              <span className="text-2xl font-black text-rose-600 tracking-tight">
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              id="cart_express_checkout_button"
              onClick={onTriggerCheckout}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center space-x-2 transition-transform duration-200 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-98 cursor-pointer text-sm"
            >
              <ShieldCheck className="w-4 h-4 text-rose-100" />
              <span>Express Insured Checkout</span>
            </button>

            <div className="text-center mt-3 text-[10px] text-stone-400">
              🔒 256-Bit SSL Encripted Checkout Connection Guaranteed
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
