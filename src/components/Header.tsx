import React, { useState } from 'react';
import { Menu, X, ShoppingBag, ShieldCheck, Ticket, RotateCcw, Heart, Star } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  activeTab: 'shop' | 'track' | 'admin' | 'reviews';
  setActiveTab: (tab: 'shop' | 'track' | 'admin' | 'reviews') => void;
  adminAuthenticated: boolean;
  setAdminAuthenticated: (val: boolean) => void;
}

export default function Header({
  cartCount,
  onOpenCart,
  activeTab,
  setActiveTab,
  adminAuthenticated,
  setAdminAuthenticated
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleAdminToggle = () => {
    if (activeTab === 'admin') {
      setActiveTab('shop');
    } else {
      if (adminAuthenticated) {
        setActiveTab('admin');
      } else {
        setShowAdminLogin(true);
      }
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Retrieve primary passcode robustly via static analysis compliant syntax
    let envPasscode: any = undefined;
    try {
      // @ts-ignore
      envPasscode = import.meta.env.VITE_ADMIN_PASSCODE;
    } catch {
      // safe fallback
    }

    try {
      if (!envPasscode && typeof process !== 'undefined' && process.env) {
        envPasscode = process.env.VITE_ADMIN_PASSCODE || process.env.ADMIN_PASSCODE;
      }
    } catch {
      // safe fallback
    }

    let expectedPasscode = (envPasscode && typeof envPasscode === 'string') 
      ? envPasscode.trim() 
      : 'pinkaura2026';
    
    if (expectedPasscode.startsWith('"') && expectedPasscode.endsWith('"')) {
      expectedPasscode = expectedPasscode.slice(1, -1).trim();
    } else if (expectedPasscode.startsWith("'") && expectedPasscode.endsWith("'")) {
      expectedPasscode = expectedPasscode.slice(1, -1).trim();
    }

    // Retrieve secondary passcode robustly via static analysis compliant syntax
    let envAltPasscode: any = undefined;
    try {
      // @ts-ignore
      envAltPasscode = import.meta.env.VITE_ALT_ADMIN_PASSCODE;
    } catch {
      // safe fallback
    }

    try {
      if (!envAltPasscode && typeof process !== 'undefined' && process.env) {
        envAltPasscode = process.env.VITE_ALT_ADMIN_PASSCODE || process.env.ALT_ADMIN_PASSCODE;
      }
    } catch {
      // safe fallback
    }

    let expectedAltPasscode = (envAltPasscode && typeof envAltPasscode === 'string') 
      ? envAltPasscode.trim() 
      : 'pinkaura_owner';
    
    if (expectedAltPasscode.startsWith('"') && expectedAltPasscode.endsWith('"')) {
      expectedAltPasscode = expectedAltPasscode.slice(1, -1).trim();
    } else if (expectedAltPasscode.startsWith("'") && expectedAltPasscode.endsWith("'")) {
      expectedAltPasscode = expectedAltPasscode.slice(1, -1).trim();
    }

    const inputPin = pinCode.trim();

    if (inputPin === expectedPasscode || inputPin === expectedAltPasscode) {
      setAdminAuthenticated(true);
      setActiveTab('admin');
      setShowAdminLogin(false);
      setPinCode('');
      setLoginError('');
    } else {
      setLoginError('Incorrect Passcode. Please try again.');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => { setActiveTab('shop'); setIsMenuOpen(false); }}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-rose-50 border border-rose-100 group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-200 group-hover:fill-rose-300 transition-colors" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-400 animate-ping" />
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-2xl font-semibold tracking-wide text-stone-900 leading-none block">
                Pinkaura
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-pink-500 font-semibold block leading-none mt-1">
                By Mashreen • Kashmir
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <button
              onClick={() => setActiveTab('shop')}
              className={`font-medium text-sm tracking-wide transition-colors duration-200 relative py-1 ${
                activeTab === 'shop' 
                  ? 'text-rose-600 font-semibold' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Shop Collection
              {activeTab === 'shop' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-rose-500 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`font-medium text-sm tracking-wide transition-colors duration-200 relative py-1 ${
                activeTab === 'reviews' 
                  ? 'text-rose-600 font-semibold' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Customer Reviews
              {activeTab === 'reviews' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-rose-500 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('track')}
              className={`font-medium text-sm tracking-wide transition-colors duration-200 relative py-1 ${
                activeTab === 'track' 
                  ? 'text-rose-600 font-semibold' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Track Your Order
              {activeTab === 'track' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-rose-500 rounded-full" />
              )}
            </button>
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center space-x-4">
            
            {/* Promo Banner Trigger */}
            <div className="hidden lg:flex items-center space-x-1.5 text-[11px] font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
               <Ticket className="w-3.5 h-3.5 text-rose-500" />
              <span>Use Code: <strong className="font-bold">KASHMIR</strong> (25% Off)</span>
            </div>

            {/* Cart Button */}
            <button 
              id="header_cart_button"
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full hover:bg-stone-50 text-stone-700 hover:text-stone-900 border border-stone-100 transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-5 h-5 text-stone-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Key Switcher */}
            <button
              onClick={handleAdminToggle}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wide transition-all duration-300 ${
                activeTab === 'admin'
                  ? 'bg-stone-900 text-amber-400 border-stone-900 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50 hover:text-stone-900'
              }`}
              title="Toggle Manager Dashboard"
            >
              <ShieldCheck className={`w-4 h-4 ${activeTab === 'admin' ? 'text-amber-400' : 'text-stone-400'}`} />
              <span className="hidden sm:inline">
                {activeTab === 'admin' ? 'Owner Dashboard' : 'Owner Area'}
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-stone-50 border border-stone-100"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-rose-100 animate-slideDown">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => { setActiveTab('shop'); setIsMenuOpen(false); }}
              className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm ${
                activeTab === 'shop' ? 'bg-rose-50 text-rose-600' : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              Shop Collection
            </button>
            <button
              onClick={() => { setActiveTab('reviews'); setIsMenuOpen(false); }}
              className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm ${
                activeTab === 'reviews' ? 'bg-rose-50 text-rose-600' : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              Customer Reviews
            </button>
            <button
              onClick={() => { setActiveTab('track'); setIsMenuOpen(false); }}
              className={`block w-full text-left px-3 py-2 rounded-md font-medium text-sm ${
                activeTab === 'track' ? 'bg-rose-50 text-rose-600' : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              Track Your Order
            </button>
            <button
              onClick={() => { handleAdminToggle(); setIsMenuOpen(false); }}
              className={`flex items-center space-x-2 w-full text-left px-3 py-2.5 rounded-md font-medium text-sm ${
                activeTab === 'admin' ? 'bg-stone-900 text-amber-400' : 'text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-100'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{activeTab === 'admin' ? 'Control Panel Active' : 'Owner Area (Passcode required)'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Admin Passcode Modal overlay */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl border border-rose-50 animate-scaleUp">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900">Owner Access Port</h3>
              </div>
              <button 
                onClick={() => { setShowAdminLogin(false); setLoginError(''); }}
                className="p-1 text-stone-400 hover:text-stone-600 hover:bg-stone-50 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-stone-500 text-xs mb-4">
              Please enter either your primary administrator passcode or the secondary manager key code to access the owner control panel.
            </p>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Manager Security Passcode
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-stone-850 font-mono tracking-widest text-center"
                  autoFocus
                />
              </div>

              {loginError && (
                <div className="text-red-600 text-xs text-center font-medium bg-red-50 py-1.5 rounded-lg border border-red-100">
                  {loginError}
                </div>
              )}

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setShowAdminLogin(false); setLoginError(''); }}
                  className="flex-1 px-4 py-2 border border-stone-200 text-stone-600 rounded-xl hover:bg-stone-50 text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-stone-900 hover:bg-stone-850 text-amber-400 font-semibold rounded-xl text-xs transition shadow-sm"
                >
                  Authorize Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
