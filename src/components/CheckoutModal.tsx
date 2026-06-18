import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Box, Mail, Landmark, Gift, CheckCircle2, Copy, ArrowRight } from 'lucide-react';
import { Product, Order, Coupon } from '../types';

interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions: Record<string, string>;
}

interface CheckoutModalProps {
  onClose: () => void;
  cartItems: CartItem[];
  appliedCoupon: Coupon | null;
  onPlaceOrder: (order: Order) => void;
}

export default function CheckoutModal({
  onClose,
  cartItems,
  appliedCoupon,
  onPlaceOrder
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping, 2: Payment, 3: Success
  const [copied, setCopied] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Shipping Form State
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateProv, setStateProv] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('United States');

  // Payment Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [cardName, setCardName] = useState('');
  const [formErrors, setFormErrors] = useState<string>('');

  // Math totals
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = (subtotal * appliedCoupon.discountValue) / 100;
    } else {
      if (!appliedCoupon.minPurchase || subtotal >= appliedCoupon.minPurchase) {
        discountAmount = appliedCoupon.discountValue;
      }
    }
  }
  const shippingCost = subtotal > 1500 ? 0 : 99;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  // Form submit validators
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors('');

    if (!email.trim() || !firstName.trim() || !lastName.trim() || !phone.trim() || !street.trim() || !city.trim() || !zip.trim()) {
      setFormErrors('Please fill in all the required delivery dispatch fields.');
      return;
    }

    if (!email.includes('@')) {
      setFormErrors('Please enter a valid email address.');
      return;
    }

    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors('');

    if (!cardNumber.trim() || !cardExpiry.trim() || !cardCVV.trim() || !cardName.trim()) {
      setFormErrors('Please supply your complete billing card information.');
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 15) {
      setFormErrors('Invalid card number length.');
      return;
    }

    if (cardCVV.length < 3) {
      setFormErrors('CVV must be at least 3 digits.');
      return;
    }

    // Success! Generate custom order
    const orderNum = Math.floor(10000 + Math.random() * 90000);
    const orderId = `PK-${orderNum}`;

    const newOrder: Order = {
      id: orderId,
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      customerPhone: phone,
      shippingAddress: {
        street: street,
        city: city,
        state: stateProv,
        zipCode: zip,
        country: country
      },
      items: cartItems,
      paymentMethod: `Credit Card ending *${cardNumber.slice(-4)}`,
      subtotal: subtotal,
      discount: discountAmount,
      shipping: shippingCost,
      total: grandTotal,
      couponCodeUsed: appliedCoupon?.code,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      trackingNumber: `RI-${Math.floor(100000000 + Math.random() * 900000000)}US`
    };

    onPlaceOrder(newOrder); // Register order to database/state
    setPlacedOrderId(orderId);
    setStep(3);
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(placedOrderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.slice(0, 2)}/${v.slice(2, 4)}`;
    }
    return v;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden border border-rose-50 flex flex-col md:flex-row animate-scaleUp">
        
        {/* LEFT COMPONENT/DRAWER: Checkout Forms */}
        <div className="flex-1 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-rose-100">
          
          {/* Header Close button if not succeeded */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-stone-500 uppercase tracking-widest">
              <span>Security Connection</span>
              <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            </div>
            {step !== 3 && (
              <button 
                onClick={onClose}
                className="p-1 hover:bg-stone-50 rounded-full border border-stone-150 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Stepper Status Circles */}
          {step !== 3 && (
            <div className="flex items-center justify-center space-x-3 mb-6">
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                step === 1 ? 'bg-rose-500 text-white' : 'bg-green-100 text-green-700'
              }`}>
                1
              </span>
              <span className="w-10 h-0.5 bg-stone-150" />
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                step === 2 ? 'bg-rose-500 text-white' : 'bg-stone-100 text-stone-400'
              }`}>
                2
              </span>
            </div>
          )}

          {/* Error Banner */}
          {formErrors && (
            <div className="mb-4 bg-red-50 border border-red-100 text-red-650 rounded-xl p-3 text-xs font-semibold">
              ⚠️ {formErrors}
            </div>
          )}

          {/* STEP 1: Delivery detail dispatch */}
          {step === 1 && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-stone-900 border-b border-rose-50 pb-2 flex items-center">
                <Box className="w-4 h-4 mr-2 text-rose-500" />
                <span>Delivery Gift Dispatch</span>
              </h2>

              <div>
                <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. buyer@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="First"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Last"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Phone Contact *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  >
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Germany</option>
                    <option>France</option>
                    <option>India</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Street address, apartment, suite"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-1">
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="New York"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    State/Prov *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="NY"
                    value={stateProv}
                    onChange={(e) => setStateProv(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Zip Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="10001"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 hover:bg-stone-850 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow transition-all mt-6 cursor-pointer"
              >
                <span>Proceed to Safe Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 2: Secure card billing */}
          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-stone-900 border-b border-rose-50 pb-2 flex items-center">
                <CreditCard className="w-4 h-4 mr-2 text-rose-500" />
                <span>Secure Credit Card Payment</span>
              </h2>

              {/* Graphical Credit Card Mockup */}
              <div className="relative h-40 w-full bg-gradient-to-tr from-stone-900 via-rose-950 to-stone-950 rounded-2xl p-5 text-white flex flex-col justify-between shadow-md mb-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl" />
                
                <div className="flex justify-between items-start">
                  <Landmark className="w-6 h-6 text-rose-250" />
                  <span className="text-[9px] uppercase tracking-widest text-rose-300 font-bold">Pinkaura Kashmir Pay</span>
                </div>

                <div className="space-y-1">
                  <span className="block font-mono text-md tracking-wider text-stone-200">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase tracking-wider">Cardholder</span>
                    <span className="font-medium tracking-wide uppercase text-stone-100">{cardName || 'YOUR FULL NAME'}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-stone-400 uppercase tracking-wider">Expires</span>
                    <span className="font-mono font-medium text-stone-100">{cardExpiry || 'MM/YY'}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                  Credit Card Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="4111 2222 3333 4444"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-mono font-medium focus:ring-1 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                  Cardholder Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-medium focus:ring-1 focus:ring-rose-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Expiration Date
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-mono font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-wider mb-1">
                    Security Code (CVV)
                  </label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="123"
                    value={cardCVV}
                    onChange={(e) => setCardCVV(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-mono font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-stone-200 hover:bg-stone-50 text-stone-600 rounded-xl text-xs font-bold transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl text-xs shadow-md transition cursor-pointer"
                >
                  Place order (${grandTotal.toFixed(2)})
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Order custom success page */}
          {step === 3 && (
            <div className="text-center py-6 space-y-5 animate-scaleUp">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 border border-green-200 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 animate-scaleUp" />
                </div>
              </div>

              <h2 className="font-serif text-2xl font-black text-stone-900 leading-tight">
                Order Placed Successfully!
              </h2>

              <p className="text-stone-500 text-xs max-w-sm mx-auto leading-relaxed">
                Your luxury Pinkaura Kashmiri accessory order is locked in! The designer tilla tinsel polishing and custom wrapping sequence have been registered.
              </p>

              {/* Order ID Container */}
              <div className="p-4 bg-stone-50 rounded-2xl border border-rose-100 flex flex-col items-center justify-center max-w-xs mx-auto">
                <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-semibold">Your Order ID Code</span>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="font-mono text-lg font-black text-rose-600">{placedOrderId}</span>
                  <button
                    onClick={handleCopyId}
                    className="p-1 px-1.5 hover:bg-stone-150 rounded text-stone-500 hover:text-stone-700 transition"
                    title="Copy Order ID"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                {copied && (
                  <span className="text-[10px] text-green-700 font-semibold mt-1">
                    Copied safely to clipboard!
                  </span>
                )}
              </div>

              {/* Next navigation instructions */}
              <div className="bg-amber-50 hover:bg-amber-100/50 border border-amber-100 rounded-xl p-3 max-w-xs mx-auto text-left text-[11px] leading-relaxed text-amber-900">
                💡 <strong className="font-bold">How to Track:</strong> Click "Track Your Order" in the top navigation panel, input <code className="font-mono bg-amber-100 px-1 py-0.5 rounded text-amber-955 font-bold">{placedOrderId}</code> to watch the live custom processing, dispatching, and postage steps!
              </div>

              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="w-full bg-stone-900 hover:bg-stone-850 text-white font-bold py-3.5 rounded-xl text-xs transition cursor-pointer"
                >
                  Continue Browsing Store
                </button>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT DRAWER: Summary of items */}
        {step !== 3 && (
          <div className="w-full md:w-72 bg-gradient-to-b from-stone-50 to-white p-6 justify-between flex flex-col border-t md:border-t-0 md:border-l border-rose-50">
            <div>
              <h3 className="font-serif text-[14px] font-bold text-stone-900 border-b border-rose-100 pb-2 mb-4 flex items-center">
                <Gift className="w-4 h-4 mr-1.5 text-rose-500" />
                <span>Gift Basket Summary</span>
              </h3>

              {/* Iterative lists */}
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                {cartItems.map((item, id) => (
                  <div key={id} className="flex space-x-2 text-xs">
                    <img 
                      src={item.product.image} 
                      alt="" 
                      className="w-10 h-10 rounded object-cover border border-stone-200 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="block font-bold text-stone-800 truncate leading-tight">
                        {item.product.title}
                      </span>
                      <span className="block text-[10px] text-stone-500 mt-0.5">
                        Qty: {item.quantity} • ₹{item.product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Calculations */}
            <div className="mt-8 pt-4 border-t border-rose-100 space-y-2 text-xs text-stone-600 font-medium">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>🏷️ Coupon ({appliedCoupon.code})</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Insured Priority Shipping</span>
                {shippingCost === 0 ? (
                  <span className="text-green-600 font-bold uppercase">FREE</span>
                ) : (
                  <span>₹{shippingCost.toLocaleString('en-IN')}</span>
                )}
              </div>

              <div className="flex justify-between text-stone-900 font-bold text-sm pt-2 border-t border-rose-100/60">
                <span>Total Due</span>
                <span className="text-rose-600 font-black">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
