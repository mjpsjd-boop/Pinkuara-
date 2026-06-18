import React, { useState, useEffect } from 'react';
import { 
  Heart, Star, Clock, Gift, ShieldCheck, Truck, RotateCcw, 
  MessageSquare, User, Sparkles, Send, MapPin, BadgeCheck, Instagram
} from 'lucide-react';
import { Product, Review, Category } from '../types';
import ProductCard from './ProductCard';

interface StorefrontProps {
  products: Product[];
  categories?: Category[];
  reviews: Review[];
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product, options: Record<string, string>) => void;
  onAddReview: (r: Review) => void;
  wishlist?: Product[];
  onToggleWishlist?: (p: Product, e: React.MouseEvent) => void;
  midnightSaleText?: string;
}

export default function Storefront({
  products,
  categories = [],
  reviews,
  onSelectProduct,
  onAddToCart,
  onAddReview,
  wishlist = [],
  onToggleWishlist,
  midnightSaleText = 'Midnight Rose Sale : -50% OFF'
}: StorefrontProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // Sale countdown clock states
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 35 });
  
  // Submit review form states
  const [revName, setRevName] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revImage, setRevImage] = useState('');
  const [showReviewSuccessFlag, setShowReviewSuccessFlag] = useState(false);

  // Review Stories Play state
  const [activeStoryIndex, setActiveStoryIndex] = useState<number>(0);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState<boolean>(false);
  const [storyProgress, setStoryProgress] = useState<number>(0);
  const [isStoryPaused, setIsStoryPaused] = useState<boolean>(false);

  // Auto-advance reviews story progress
  useEffect(() => {
    if (reviews.length === 0 || isStoryPaused) return;

    const intervalTime = 50; // duration ticks
    const totalDuration = 5000; // 5 seconds
    const increment = (intervalTime / totalDuration) * 100;

    const progressTimer = setInterval(() => {
      setStoryProgress(prev => {
        if (prev >= 100) {
          // Go to next story
          setActiveStoryIndex(prevIndex => (prevIndex + 1) % reviews.length);
          return 0;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(progressTimer);
  }, [reviews.length, isStoryPaused, activeStoryIndex]);

  // Reset progress when index changes manually
  useEffect(() => {
    setStoryProgress(0);
  }, [activeStoryIndex]);

  const indexToProgressWidth = (idx: number) => {
    if (idx < activeStoryIndex) return '100%';
    if (idx === activeStoryIndex) return `${storyProgress}%`;
    return '0%';
  };

  // Tick the countdown timer downwards
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 14, seconds: 59 }; // loop
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;

    const newReview: Review = {
      id: `rev-${Math.floor(1000 + Math.random() * 9000)}`,
      productId: 'prod-rotating-rose', // Default attach to rotating rose
      userName: revName.trim(),
      rating: revRating,
      comment: revComment.trim(),
      createdAt: new Date().toISOString(),
      verified: true,
      photoUrl: revImage.trim() || undefined
    };

    onAddReview(newReview);
    setRevName('');
    setRevComment('');
    setRevRating(5);
    setRevImage('');
    setShowReviewSuccessFlag(true);
    setTimeout(() => {
      setShowReviewSuccessFlag(false);
    }, 2500);
  };

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const getCategoryImage = (catId: string) => {
    if (catId === 'all') {
      return products[0]?.image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=300';
    }
    const catMatch = categories.find(c => c.id === catId);
    if (catMatch && catMatch.image) return catMatch.image;

    const match = products.find(p => p.category === catId);
    if (match) return match.image;
    
    // Curated high-res fallbacks
    const fallbacks: Record<string, string> = {
      'jewelry-box': 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=300',
      'necklaces': 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=300',
      'rings': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300',
      'bracelets': 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=300'
    };
    return fallbacks[catId] || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=300';
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO BANNER SECTION (High Conversion focus) */}
      <section className="relative overflow-hidden bg-gradient-to-tr from-[#fff5f5] via-[#faf9f6] to-[#fffcfc] border-b border-rose-100 py-16 sm:py-24">
        {/* Subtle decorative background lights */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-pink-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-150/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Texts Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Flash Countdown Flag */}
              <div className="inline-flex items-center space-x-2 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-bounce">
                <Clock className="w-4 h-4 text-rose-500" />
                <span>{midnightSaleText} Ends In {timeLeft.minutes}m {timeLeft.seconds < 10 ? `0${timeLeft.seconds}` : timeLeft.seconds}s</span>
              </div>

              {/* Master Heading */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-stone-900 leading-tight">
                Kashmir's Most <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-700">
                  Affordable Accessory Shop
                </span>
              </h1>

              {/* Tagline */}
              <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-serif italic text-stone-700">
                "اَلْحَمْدُ لِلَّه 🌸 Kashmir's most affordable accessory &amp; traditional jewellery collection selected with absolute elegance by Mashreen. No return / exchange."
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href="#catalog_grid_anchor"
                  className="w-full sm:w-auto text-center bg-pink-550 hover:bg-pink-600 bg-rose-500 hover:bg-rose-600 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-rose-250 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 text-sm uppercase tracking-wider cursor-pointer"
                >
                  Shop Royal Classics
                </a>
              </div>

              {/* Instant assurances */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-rose-100/60 max-w-md mx-auto lg:mx-0 text-[11px] font-bold text-stone-500 uppercase tracking-wide">
                <div className="flex items-center space-x-1 justify-center lg:justify-start">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                  <span>3-Year Rose Hydrate</span>
                </div>
                <div className="flex items-center space-x-1 justify-center lg:justify-start">
                  <Truck className="w-4 h-4 text-rose-500" />
                  <span>Free INSURED USA</span>
                </div>
                <div className="flex items-center space-x-1 justify-center lg:justify-start">
                  <RotateCcw className="w-4 h-4 text-amber-500" />
                  <span>30-Day returns</span>
                </div>
              </div>

            </div>

            {/* Right Interactive Image Hero mock */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-rose-100 bg-white p-3 rotate-1 hover:rotate-0 transition-all duration-500 group cursor-pointer relative"
                   onClick={() => products[0] && onSelectProduct(products[0])}>
                <img
                  src={products[0]?.image || "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"}
                  alt={products[0]?.title || "Pinkaura Best Seller"}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-102 transition duration-500"
                />
                <div className="absolute top-6 right-6 bg-stone-900/95 backdrop-blur-xs text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                  ★ INSTAGRAM TRENDING
                </div>
                <div className="absolute inset-x-6 bottom-6 bg-white/95 backdrop-blur-xs rounded-2xl p-4 border border-rose-100 shadow-lg flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-400">By Mashreen Showcase</span>
                    <strong className="font-serif text-sm text-stone-850 line-clamp-1">{products[0]?.title || "Elegant Royal Gold Link Watch"}</strong>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <span className="text-xs text-stone-400 line-through block">₹{(products[0]?.originalPrice || 4999).toLocaleString('en-IN')}</span>
                    <strong className="text-rose-600 font-black text-lg">₹{(products[0]?.price || 2499).toLocaleString('en-IN')}</strong>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US / ASSURANCES BADGES */}
      <section id="why_choose_us_anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-rose-500 font-bold uppercase text-[11px] tracking-widest block">Authentic Kashmir Collections</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">Affordable Luxury Standards</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          <div className="bg-white p-6 rounded-3xl border border-rose-50 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
              <Gift className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base font-bold text-stone-900">Wholesale Accessory Pricing</h4>
            <p className="text-stone-500 text-xs leading-relaxed">
              We present کشمیر's most affordable premium gold jewellery, link watches, and elegant wedding pouches with unmatched value.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-rose-50 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base font-bold text-stone-900">Traditional Golden Tilla Work</h4>
            <p className="text-stone-500 text-xs leading-relaxed">
              Every velvet wedding bag features original traditional golden tilla embroidery threads hand-braided by local artisans.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-rose-50 text-center space-y-3 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base font-bold text-stone-900">Anti-Tarnish Polish Comfort</h4>
            <p className="text-stone-500 text-xs leading-relaxed">
              Fully anti-rust, low-sensitizing premium plating. Selected for high-intensity wear so pieces retain long-standing brilliant luster.
            </p>
          </div>

        </div>
      </section>

      {/* SHOP BY CATEGORY CIRCULAR INSTAGRAM-STYLE NAVIGATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between border-b border-rose-100 pb-3">
          <div>
            <span className="text-rose-500 font-extrabold uppercase text-[10px] tracking-wider block">Discover Our World</span>
            <h3 className="font-serif text-xl sm:text-2xl font-black text-stone-900 leading-tight">Shop By Category</h3>
          </div>
          <span className="text-xs text-stone-400 font-medium hidden sm:inline flex items-center space-x-1">
            <span>Swipe catalog filters</span>
            <span>➔</span>
          </span>
        </div>
        
        {/* Story Circles Slider Row */}
        <div className="flex items-center space-x-5 overflow-x-auto pb-4 scrollbar-none snap-x scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0">
          {[
            { id: 'all', title: 'All Products', desc: 'Full Premium List' },
            ...categories
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            const catImage = getCategoryImage(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const el = document.getElementById('catalog_grid_anchor');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex flex-col items-center min-w-[90px] sm:min-w-[115px] space-y-2.5 snap-start group cursor-pointer focus:outline-none focus:ring-0"
              >
                {/* Visual Image Bubble Ring */}
                <div className={`relative p-0.5 rounded-full transition duration-300 transform group-hover:scale-105 active:scale-95 ${
                  isActive 
                    ? 'bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 p-[3px] shadow-sm shadow-rose-200' 
                    : 'bg-stone-200 group-hover:bg-rose-300'
                }`}>
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white overflow-hidden bg-stone-50">
                    <img
                      src={catImage}
                      alt={cat.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>
                  {isActive && (
                    <span className="absolute bottom-0 right-0 bg-rose-500 text-white rounded-full p-1 border border-white text-[9px] font-bold shadow-xs leading-none">
                      ✓
                    </span>
                  )}
                </div>
                
                {/* Labels under the image bubble */}
                <div className="text-center">
                  <span className={`block text-[11px] sm:text-xs font-bold transition duration-200 line-clamp-1 ${
                    isActive ? 'text-rose-600 font-black' : 'text-stone-750 group-hover:text-rose-500'
                  }`}>
                    {cat.title}
                  </span>
                  <span className="block text-[9px] text-stone-400 font-semibold tracking-wide leading-none mt-1">
                    {cat.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>



      {/* 3. PRODUCT CATALOG SEARCH PANEL & GRID */}
      <section id="catalog_grid_anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-rose-100 pb-6 mb-8">
          <div>
            <span className="text-rose-500 font-bold uppercase text-[11px] tracking-widest block">Mashreen Premium Choices</span>
            <h2 className="font-serif text-3xl font-extrabold text-stone-900">Elegant Ornaments</h2>
            <p className="text-xs text-stone-400 mt-1">Free Kashmir priority dispatch and delicate gifting wrap with all selections today! No return / exchange.</p>
          </div>

          {/* Filtering buttons */}
          <div className="flex bg-stone-100 rounded-xl p-1 border border-stone-200/65 flex-wrap gap-1">
            {[
              { id: 'all', title: 'All Products' },
              ...categories.map(c => ({ id: c.id, title: c.title }))
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  activeCategory === tab.id
                    ? 'bg-rose-500 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onSelect={onSelectProduct}
              onAddToCart={onAddToCart}
              isWishlisted={wishlist.some(w => w.id === p.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* 4. REAL CUSTOMER REVIEWS TESTIMONIALS SECTION */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-rose-100 rounded-3xl py-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Testimonials Metrics & Form Submit */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-rose-500 font-bold uppercase text-[10px] tracking-widest block">Client Feedback</span>
            <h3 className="font-serif text-2xl font-black text-stone-900 mt-1">What Pinkaura Buyers Say</h3>
            
            {/* General Score average rating */}
            <div className="flex items-center space-x-2 mt-3">
              <div className="flex space-x-0.5">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <span className="text-sm font-black text-stone-900">4.9 / 5.0</span>
              <span className="text-xs text-stone-400">({reviews.length} Kashmir verified reviews)</span>
            </div>
          </div>

          {/* New Review Submission form */}
          <div className="bg-stone-50 rounded-2xl p-5 border border-stone-150">
            <h4 className="font-serif text-sm font-bold text-stone-900 mb-3 flex items-center space-x-1">
              <MessageSquare className="w-4 h-4 text-rose-500" />
              <span>Share Your Pinkaura Experience</span>
            </h4>

            <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs font-semibold text-stone-700">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-605 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Christian P."
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    className="w-full bg-white px-3 py-2 rounded-lg border border-stone-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-605 mb-1">Stars Rating</label>
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="w-full bg-white px-3 py-2 rounded-lg border border-stone-200 text-xs font-bold text-amber-600"
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value="4">⭐⭐⭐⭐ (4/5)</option>
                    <option value="3">⭐⭐⭐ (3/5)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-605 mb-1">Upload Photo URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://unsplash.com/..."
                  value={revImage}
                  onChange={(e) => setRevImage(e.target.value)}
                  className="w-full bg-white px-3 py-2 rounded-lg border border-stone-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-605 mb-1">Your Review Comment</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about the tarnish durability, tilla work, or accessory design elegance..."
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  className="w-full bg-white px-3 py-2 rounded-lg border border-stone-200 text-xs font-normal"
                />
              </div>

              {showReviewSuccessFlag && (
                <div className="bg-green-150 text-green-800 p-2 rounded-lg text-[11px] font-bold text-center border border-green-200">
                  🎉 Review published instantly! Reflected below.
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 rounded-xl uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <span>Publish Review</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Right Panel: Story Bubbles and Spotlight Player */}
        <div className="lg:col-span-7 space-y-6" id="reviews_story_bubbles_panel">
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-pink-600 bg-pink-50 border border-pink-100 px-2.5 py-0.5 rounded-full inline-block">
              ⚡ LIVE CLIENT SNAPSHOTS
            </span>
            <h4 className="font-serif text-lg font-black text-stone-900 mt-2">
              Kashmiri Client Stories
            </h4>
            <p className="text-stone-400 text-xs mt-0.5">
              Tap any bubble below to view live purchase highlights, photos, and genuine feedback stories.
            </p>
          </div>

          {/* horizontal lane of story bubbles */}
          <div className="flex space-x-4 overflow-x-auto py-2.5 px-1 scrollbar-none">
            {reviews.map((rev, idx) => {
              const isActive = activeStoryIndex === idx;
              // Initials for avatar
              const initials = rev.userName ? rev.userName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'PA';
              
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => {
                    setActiveStoryIndex(idx);
                    setIsStoryModalOpen(true);
                  }}
                  className="flex flex-col items-center space-y-1.5 focus:outline-none group cursor-pointer shrink-0"
                  id={`review-story-bubble-${rev.id}`}
                >
                  <div className={`relative p-[2.5px] rounded-full transition-transform duration-300 transform group-hover:scale-105 active:scale-95 ${
                    isActive 
                      ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 ring-2 ring-rose-200/50' 
                      : 'bg-stone-200 group-hover:bg-gradient-to-tr group-hover:from-pink-400 group-hover:to-rose-500'
                  }`}>
                    <div className="bg-white p-[2px] rounded-full">
                      {rev.photoUrl ? (
                        <img
                          src={rev.photoUrl}
                          alt={rev.userName}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover rounded-full"
                        />
                      ) : (
                        <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center font-bold text-xs text-rose-600 border border-rose-100 uppercase">
                          {initials}
                        </div>
                      )}
                    </div>

                    {/* LIVE tag/pips for active highlights */}
                    <span className="absolute -bottom-1 left-7 transform -translate-x-1/2 bg-rose-600 text-[8px] font-black text-white px-1 py-0.5 rounded-full scale-90 tracking-wider">
                      LIVE
                    </span>

                  </div>
                  <span className="text-[10px] font-bold text-stone-700 max-w-[70px] truncate leading-tight mt-1 text-center">
                    {rev.userName}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Spotlight Active Story player */}
          {reviews.length > 0 && (
            <div 
              className="bg-stone-50 border border-stone-150 rounded-2xl p-5 relative overflow-hidden shadow-2xs hover:shadow-sm transition-all duration-300 group"
              onMouseEnter={() => setIsStoryPaused(true)}
              onMouseLeave={() => setIsStoryPaused(false)}
              onTouchStart={() => setIsStoryPaused(true)}
              onTouchEnd={() => setIsStoryPaused(false)}
              id="live-reviews-player-spotlight"
            >
              {/* Animated Segment Progress at top */}
              <div className="flex space-x-1 mb-4 h-1 w-full bg-stone-200/50 rounded-full overflow-hidden">
                {reviews.map((_, idx) => (
                  <div
                    key={idx}
                    className="h-full flex-1 bg-stone-200 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-rose-500 transition-all duration-75"
                      style={{
                        width: indexToProgressWidth(idx)
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Review details block */}
              {(() => {
                const currentReview = reviews[activeStoryIndex] || reviews[0];
                const correspondingProduct = products.find(p => p.id === currentReview.productId);
                
                return (
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        {currentReview.photoUrl ? (
                          <img 
                            src={currentReview.photoUrl} 
                            alt={currentReview.userName} 
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-full border border-rose-100"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-xs rounded-full border border-rose-100">
                            {currentReview.userName ? currentReview.userName.charAt(0).toUpperCase() : 'P'}
                          </div>
                        )}
                        <div>
                          <div className="flex items-center space-x-1.5">
                            <span className="text-xs font-black text-stone-900 leading-none">{currentReview.userName}</span>
                            {currentReview.verified && (
                              <span className="inline-flex items-center text-[7px] font-extrabold bg-green-50 text-green-700 border border-green-150 px-1 py-0.5 rounded-sm uppercase tracking-wide">
                                Verified Gifter
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-stone-400 font-medium leading-none block mt-1">
                            Published {new Date(currentReview.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex space-x-0.5 bg-white px-2 py-0.5 rounded-full border border-stone-150">
                        {Array.from({ length: currentReview.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className={currentReview.photoUrl ? "md:col-span-8 space-y-2" : "md:col-span-12 space-y-2"}>
                        <p className="text-stone-700 text-xs leading-relaxed font-serif italic text-stone-800">
                          "{currentReview.comment}"
                        </p>

                        {/* Associated product */}
                        {correspondingProduct && (
                          <button
                            type="button"
                            onClick={() => onSelectProduct(correspondingProduct)}
                            className="text-[10px] font-bold text-rose-600 hover:text-rose-700 underline flex items-center space-x-1 cursor-pointer"
                          >
                            <span>Matching Item: {correspondingProduct.title}</span>
                            <span>→</span>
                          </button>
                        )}
                      </div>

                      {currentReview.photoUrl && (
                        <div className="md:col-span-4 flex justify-center">
                          <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-stone-200 shadow-2xs group-hover:scale-102 transition duration-300">
                            <img 
                              src={currentReview.photoUrl} 
                              alt="Review attachments clip" 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Left/Right manual arrows + Immersive view controls */}
                    <div className="flex items-center justify-between pt-3 border-t border-stone-150/80 text-[11px] font-bold text-stone-500">
                      <div className="flex items-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveStoryIndex(prev => (prev - 1 + reviews.length) % reviews.length)}
                          className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 transition cursor-pointer"
                        >
                          Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveStoryIndex(prev => (prev + 1) % reviews.length)}
                          className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 hover:bg-stone-100 transition cursor-pointer"
                        >
                          Next
                        </button>
                        <span className="text-stone-400 font-mono text-[10px] ml-1">
                          {activeStoryIndex + 1} of {reviews.length}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsStoryModalOpen(true)}
                        className="inline-flex items-center space-x-1.5 text-rose-600 bg-rose-50 border border-rose-100 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer"
                      >
                        <Instagram className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
                        <span>Immersive Theater View</span>
                      </button>
                    </div>

                  </div>
                );
              })()}
            </div>
          )}

        </div>

      </section>

      {/* 4.1 THEATRICAL IMMERSIVE INSTAGRAM STORY MODAL */}
      {isStoryModalOpen && reviews.length > 0 && (
        <div 
          className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn"
          id="reviews-immersive-story-modal"
        >
          {/* Backdrop click to close */}
          <div 
            className="absolute inset-0 cursor-zoom-out"
            onClick={() => setIsStoryModalOpen(false)}
          />

          {/* Phone Canvas container */}
          <div 
            className="w-full max-w-sm aspect-[9/16] bg-stone-900 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col justify-between border border-stone-800 z-10 select-none animate-scaleIn"
            onMouseEnter={() => setIsStoryPaused(true)}
            onMouseLeave={() => setIsStoryPaused(false)}
            onTouchStart={() => setIsStoryPaused(true)}
            onTouchEnd={() => setIsStoryPaused(false)}
          >
            {/* Background Backdrop Blur Wallpaper */}
            {reviews[activeStoryIndex]?.photoUrl ? (
              <div className="absolute inset-0 z-0">
                <img 
                  src={reviews[activeStoryIndex].photoUrl} 
                  alt="" 
                  className="w-full h-full object-cover opacity-35 blur-md scale-105" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/85" />
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/60 via-stone-950 to-rose-950/80 z-0 opacity-90">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
              </div>
            )}

            {/* Story Header overlay */}
            <div className="p-4 space-y-3 relative z-10">
              
              {/* Segmented active Progress Indicator */}
              <div className="flex space-x-1 h-[3px]">
                {reviews.map((_, idx) => (
                  <div
                    key={idx}
                    className="h-full flex-1 bg-white/20 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-white transition-all duration-75"
                      style={{
                        width: indexToProgressWidth(idx)
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Owner Info Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[1.5px] shrink-0">
                    <div className="w-full h-full rounded-full bg-stone-900 p-[1px]">
                      {reviews[activeStoryIndex]?.photoUrl ? (
                        <img 
                          src={reviews[activeStoryIndex].photoUrl} 
                          alt="" 
                          className="w-full h-full rounded-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-pink-100 flex items-center justify-center font-extrabold text-[9px] text-pink-600">
                          {reviews[activeStoryIndex]?.userName ? reviews[activeStoryIndex].userName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'PA'}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-white text-xs font-extrabold leading-none">pinkaurabym buyer</span>
                      {reviews[activeStoryIndex]?.verified && (
                        <span className="bg-pink-600/95 text-white text-[7px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
                          CLIENT LOVE
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] text-white/50 font-medium leading-none block mt-1">
                      by {reviews[activeStoryIndex]?.userName || 'Verified Buyer'}
                    </span>
                  </div>
                </div>

                {/* Right controls: PlayPause badge & Close Button */}
                <div className="flex items-center space-x-2.5">
                  <span className="text-[8px] bg-white/10 border border-white/15 text-white/70 px-1.5 py-0.5 rounded-full font-mono uppercase tracking-widest scale-90">
                    {isStoryPaused ? 'Paused' : 'Playing'}
                  </span>
                  <button 
                    type="button"
                    onClick={() => setIsStoryModalOpen(false)}
                    className="p-1 px-2.5 text-sm font-bold bg-white/10 hover:bg-white/20 text-white rounded-full transition cursor-pointer"
                    title="Close Stories"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>

            {/* Tap Gestures Left/Right Overlays (Transparent pointer targets) */}
            <div className="absolute inset-y-16 left-0 w-1/4 z-20 cursor-w-resize" onClick={() => setActiveStoryIndex(prev => (prev - 1 + reviews.length) % reviews.length)} />
            <div className="absolute inset-y-16 right-0 w-1/4 z-20 cursor-e-resize" onClick={() => setActiveStoryIndex(prev => (prev + 1) % reviews.length)} />

            {/* Center Visual Story Board Content */}
            <div className="flex-1 px-6 flex flex-col justify-center items-center text-center relative z-10 select-none pointer-events-none">
              
              {/* Photo Showcase centered if exists */}
              {reviews[activeStoryIndex]?.photoUrl && (
                <div className="w-full max-h-[220px] aspect-video sm:aspect-square bg-stone-950/40 rounded-2xl overflow-hidden border border-white/10 shadow-lg mb-6 flex items-center justify-center">
                  <img 
                    src={reviews[activeStoryIndex].photoUrl} 
                    alt="Pinkaura kashmiri ornament highlight" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {/* Huge Stars */}
              <div className="flex space-x-1 mb-3">
                {Array.from({ length: reviews[activeStoryIndex]?.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-450" />
                ))}
              </div>

              {/* Beautiful message comments */}
              <p className="font-serif text-sm sm:text-base text-white/95 leading-relaxed italic max-w-xs select-none">
                "{reviews[activeStoryIndex]?.comment}"
              </p>

              {/* Traditional ornament stamp decorative watermark */}
              <div className="text-[10px] text-white/30 font-serif font-black uppercase tracking-widest mt-4">
                ✦ Pinkaura Handcrafted Elegance ✦
              </div>
            </div>

            {/* Story Footer containing Call to Action corresponding to Product */}
            <div className="p-5 pb-8 relative z-10 flex flex-col items-center">
              {(() => {
                const currentReview = reviews[activeStoryIndex];
                const correspondingProduct = currentReview ? products.find(p => p.id === currentReview.productId) : null;
                
                return correspondingProduct ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsStoryModalOpen(false);
                      onSelectProduct(correspondingProduct);
                    }}
                    className="w-full bg-white hover:bg-rose-50 text-stone-900 hover:text-rose-600 font-extrabold text-xs py-3 px-4 rounded-xl shadow-md transition-all duration-300 transform active:scale-95 cursor-pointer flex items-center justify-center space-x-1.5 pointer-events-auto"
                  >
                    <span>Tap to Shop: {correspondingProduct.title}</span>
                    <span>→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsStoryModalOpen(false);
                      // Scroll to catalog grid anchor
                      const anchor = document.getElementById('catalog_grid_anchor');
                      if (anchor) anchor.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-white/15 hover:bg-white/20 text-white font-extrabold text-xs py-3 px-4 rounded-xl border border-white/15 transition duration-200 cursor-pointer pointer-events-auto"
                  >
                    Browse Collections Catalog
                  </button>
                );
              })()}
              
              <div className="mt-3 flex items-center space-x-1 text-[9px] text-white/40 font-bold uppercase tracking-wider">
                <span>Hold / Press to pause stories</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4.5 OFFICIAL INSTAGRAM EMBED SECTION (BOTTOM POSITION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-rose-100">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-150/80 shadow-xs space-y-6 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-rose-50 pb-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="inline-flex items-center space-x-1.5 bg-rose-50 border border-rose-100 text-rose-700 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest animate-fadeIn">
                <Instagram className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
                <span>FOLLOW @PINKAURABYM</span>
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Live Instagram Showroom
              </h3>
              <p className="text-stone-500 text-xs">
                Syncing directly with our real Instagram account. All posts and followers are live and updated in real-time.
              </p>
            </div>

            <a 
              href="https://www.instagram.com/pinkaurabym?igsh=ajFkNjZqenRwN2hr"
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer hover:shadow-md transform active:scale-95 shrink-0"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @pinkaurabym</span>
            </a>
          </div>

          <div className="bg-stone-50 rounded-2xl p-4 sm:p-6 border border-stone-200 flex flex-col justify-center">
            <div className="w-full relative overflow-hidden rounded-xl border border-stone-100 bg-white shadow-inner flex items-center justify-center">
              <iframe 
                src="https://www.instagram.com/pinkaurabym/embed/" 
                className="w-full h-[525px] border-0 rounded-xl"
                allowFullScreen
                scrolling="no"
                title="Pinkaura Live Instagram Account Feed"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[10px] text-stone-400 font-medium text-center mt-3 tracking-wide">
              🔒 Safe Official Sandbox Embed • Real-Time Counter &amp; Post Interaction Loaded Live
            </p>
          </div>
        </div>
      </section>

      {/* 5. BRAND FOOTER */}
      <footer className="border-t border-rose-100 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 text-center text-xs text-stone-500 space-y-6">
        <div className="flex justify-center items-center space-x-2">
          <Heart className="w-5 h-5 text-rose-450 fill-rose-150" />
          <span className="font-serif text-lg font-bold text-stone-900">Pinkaura Kashmir</span>
        </div>
        <p className="max-w-md mx-auto leading-relaxed">
          Kashmir's premium accessory &amp; traditional jewellery collections by Mashreen. Selected with absolute elegance, wholesale prices, and custom gifting wrap. No return / exchange.
        </p>
        <p className="text-[10px] text-stone-400 font-mono">
          &copy; {new Date().getFullYear()} Pinkaura Kashmir • accessories &amp; jewellery. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
