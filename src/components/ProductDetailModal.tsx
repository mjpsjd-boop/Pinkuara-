import React, { useState, useEffect } from 'react';
import { X, Heart, ShoppingBag, ShieldCheck, Star, Sparkles, Check, Flame } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product;
  reviews?: Review[];
  onAddReview: (review: Review) => void;
  onClose: () => void;
  onAddToCart: (product: Product, options: Record<string, string>) => void;
}

export default function ProductDetailModal({ 
  product, 
  reviews = [], 
  onAddReview, 
  onClose, 
  onAddToCart 
}: ProductDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [engravingText, setEngravingText] = useState('');
  const [wasAdded, setWasAdded] = useState(false);

  // Review Form States
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerHoveredStar, setReviewerHoveredStar] = useState<number | null>(null);
  const [reviewerComment, setReviewerComment] = useState('');
  const [reviewerPhoto, setReviewerPhoto] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const productReviews = reviews.filter(r => r.productId === product.id);

  // Initialize selected options with defaults
  useEffect(() => {
    const initial: Record<string, string> = {};
    product.options.forEach(opt => {
      if (opt.type === 'select' && opt.values && opt.values.length > 0) {
        initial[opt.name] = opt.values[0];
      } else {
        initial[opt.name] = '';
      }
    });
    setSelectedOptions(initial);
    // Reset variables
    setEngravingText('');
    setWasAdded(false);
    setActiveImageIdx(0);
  }, [product]);

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionName]: value
    }));
    if (product.options.find(o => o.name === optionName)?.type === 'text') {
      setEngravingText(value);
    }
  };

  const handleAddSubmit = () => {
    onAddToCart(product, selectedOptions);
    setWasAdded(true);
    setTimeout(() => {
      setWasAdded(false);
      onClose();
    }, 1200);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userName: reviewerName.trim(),
      rating: reviewerRating,
      comment: reviewerComment.trim(),
      createdAt: new Date().toISOString(),
      verified: true,
      photoUrl: reviewerPhoto.trim() || undefined
    };

    onAddReview(newReview);
    setReviewerComment('');
    setReviewerPhoto('');
    setReviewerName('');
    setReviewerRating(5);
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
      setIsWritingReview(false);
    }, 2000);
  };

  // Safe star render helper
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-stone-200" />);
      }
    }
    return stars;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl border border-rose-50 overflow-hidden relative my-8 animate-scaleUp">
        
        {/* Top close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-stone-500 hover:text-stone-850 hover:bg-stone-50 rounded-full transition-all border border-stone-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* LEFT: Image Gallery & Projection Emulator */}
          <div className="p-6 bg-stone-50 border-r border-rose-50 flex flex-col justify-between">
            <div>
              {/* Active Image representation */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-rose-50 shadow-xs mb-3 group relative">
                <img
                  src={product.images[activeImageIdx] || product.image}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition"
                />
                
                {/* Instant delivery tag */}
                <span className="absolute bottom-3 left-3 bg-stone-900/90 backdrop-blur-xs text-white text-[9px] font-bold tracking-wider px-3 py-1 rounded-md uppercase">
                  ✨ Real Preserved Hydrangea
                </span>
              </div>

              {/* Thumbnails */}
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-16 rounded-lg overflow-hidden bg-white border transition-all duration-300 flex-shrink-0 ${
                      activeImageIdx === idx 
                        ? 'border-rose-500 ring-2 ring-rose-350 transform scale-95' 
                        : 'border-stone-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* HIGH FIDELITY PROJECTION EMULATOR - Custom Special Feature */}
            {product.id === 'prod-rotating-rose' && (
              <div className="mt-6 p-4 bg-rose-50/50 border border-rose-100 rounded-2xl flex flex-col items-center">
                <div className="flex items-center space-x-1.5 text-rose-800 text-xs font-bold mb-2 uppercase tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-spin" />
                  <span>100 Languages Projection Lens Simulator</span>
                </div>
                
                {/* Visual Emulator circle */}
                <div className="relative w-40 h-40 rounded-full border-4 border-stone-800 bg-[#070b19] flex items-center justify-center overflow-hidden shadow-inner group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,113,133,0.3)_0%,transparent_70%)] animate-pulse" />
                  
                  {/* Rotating stellar star alignment rings */}
                  <div className="absolute w-[90%] h-[90%] rounded-full border border-rose-400/20 animate-spin" style={{ animationDuration: '40s' }} />
                  <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-rose-400/30 animate-spin" style={{ animationDuration: '24s' }} />
                  
                  {/* Languages constellation texts */}
                  <div className="absolute text-[6px] text-rose-350 select-none pointer-events-none w-full h-full p-2 text-center flex flex-col justify-between items-center rotate-45">
                    <span className="opacity-80">JE T'AIME • TE AMO</span>
                    <span className="opacity-80 font-serif">मैं तुमसे प्यार करता हूँ</span>
                    <span className="opacity-80">I LOVE YOU • ICH LIEBE DICH</span>
                  </div>
                  <div className="absolute text-[5.5px] text-pink-400 select-none pointer-events-none w-full h-full p-3 text-center flex justify-between items-center -rotate-45">
                    <span className="opacity-70">TI AMO</span>
                    <span className="opacity-70">愛してる</span>
                    <span className="opacity-70">사랑해</span>
                  </div>

                  {/* Dynamic center heart engraving custom initials alignment */}
                  <div className="relative z-10 flex flex-col items-center select-none animate-bounce" style={{ animationDuration: '3s' }}>
                    <Heart className="w-10 h-10 text-rose-500 fill-rose-500/80 animate-pulse" />
                    <span className="absolute top-2.5 text-[8.5px] font-bold text-white uppercase tracking-wider bg-stone-900/40 px-1 rounded-xs">
                      {engravingText.trim() ? engravingText.trim().substring(0, 7) : 'LOVE'}
                    </span>
                  </div>
                </div>

                <p className="text-[10px] text-stone-500 text-center mt-3 max-w-xs leading-normal">
                  💡 Type in the custom text field on the right. Shine your phone flashlight through back lens to display this projection physically on your bedroom wall!
                </p>
              </div>
            )}

            {/* Traditional ring/bracelet customization feature preview helper for celestial sets */}
            {product.id === 'prod-sun-moon-rings' && (
              <div className="mt-5 p-3.5 bg-sky-50 border border-sky-100 rounded-xl">
                <div className="flex items-center space-x-1.5 text-sky-800 text-xs font-bold mb-1.5">
                  <Sparkles className="w-4 h-4 text-sky-500" />
                  <span>Celestial Align Guarantee</span>
                </div>
                <p className="text-[10px] text-sky-700 leading-normal">
                  Both adjustable bands are formed of hypoallergenic solid 925 sterling silver with magnetic alignments. Resizable easily to fit perfectly without requiring ring sizing knowledge.
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Specs, Form, Options, Purchase */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Discount Percent and Status tag */}
              <div className="flex items-center justify-between mb-2">
                <span className="bg-red-50 text-red-700 text-[10px] font-bold px-2 rounded-full border border-red-100 uppercase tracking-wider">
                  🔥 {product.salePercentage}% Limited Time Discount
                </span>
                <div className="flex items-center text-xs text-stone-500 font-medium">
                  <span className="h-2 w-2 rounded-full bg-green-500 mr-1.5 animate-ping" />
                  <span>Fast Delivery Guarantee</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="font-serif text-2xl font-bold text-stone-900 leading-tight mb-2">
                {product.title}
              </h1>

              {/* Star Rating and details */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(productReviews.length > 0 ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length) : product.rating)}
                  <span className="text-xs font-bold text-stone-800 ml-1">
                    {(productReviews.length > 0 ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length) : product.rating).toFixed(1)}
                  </span>
                </div>
                <span className="text-stone-300">|</span>
                <a href="#product_reviews_section" className="text-xs text-stone-500 underline hover:text-rose-600 font-medium cursor-pointer">
                  {productReviews.length} Verified Buyer Testimonials
                </a>
              </div>

              {/* Pricing section with highlight container */}
              <div className="p-4 bg-stone-50 border border-rose-100 rounded-2xl mb-5 flex items-center justify-between">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider">Discounted Sale Price</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-black text-rose-600">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="text-stone-400 line-through text-md">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="bg-green-100 text-green-800 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    YOU SAVE: ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
                  </span>
                  <span className="block text-[9px] text-green-600 font-semibold mt-1 uppercase tracking-wide">
                    🎁 Free Priority Insured Shipping
                  </span>
                </div>
              </div>

              {/* Features checklists */}
              <div className="mb-6">
                <span className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Key Quality Specs</span>
                <ul className="space-y-1.5">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start text-xs text-stone-600">
                      <Check className="w-3.5 h-3.5 text-rose-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic Option Inputs for engraving/options */}
              <div className="space-y-4 pt-4 border-t border-rose-50 mb-6">
                <span className="block text-xs font-bold text-stone-800 uppercase tracking-wide">Personalize Your Gift</span>
                {product.options.map((opt, idx) => (
                  <div key={idx} className="space-y-1">
                    <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider">
                      {opt.name}
                    </label>
                    
                    {opt.type === 'select' && opt.values ? (
                      <select
                        value={selectedOptions[opt.name] || ''}
                        onChange={(e) => handleOptionChange(opt.name, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs"
                      >
                        {opt.values.map((v, i) => (
                          <option key={i} value={v}>{v}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        maxLength={20}
                        placeholder={opt.placeholder}
                        value={selectedOptions[opt.name] || ''}
                        onChange={(e) => handleOptionChange(opt.name, e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-850 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs font-medium"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons and checkout security indicators */}
            <div className="space-y-4">
              <button
                onClick={handleAddSubmit}
                disabled={wasAdded}
                className={`w-full py-4 px-6 rounded-2xl font-bold tracking-wide flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer shadow-md active:scale-98 ${
                  wasAdded 
                    ? 'bg-green-600 text-white' 
                    : 'bg-rose-500 hover:bg-rose-600 text-white'
                }`}
              >
                {wasAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added Safely to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Shopping Basket</span>
                  </>
                )}
              </button>

              {/* Secure logos and delivery guarantee */}
              <div className="text-center bg-stone-50 py-3 px-4 rounded-xl border border-stone-100 flex flex-col items-center justify-center space-y-1">
                <span className="flex items-center text-[10px] font-bold text-stone-600 uppercase tracking-widest">
                  <ShieldCheck className="w-3.5 h-3.5 text-rose-500 mr-1" />
                  Insured Checkout Assured
                </span>
                <span className="text-[9px] text-stone-400">
                  Secured SSL 256-bit encryption • 30 Day Return Policy • Visa, MC, Amex, PayPal
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* REVIEWS SECTION */}
        <div id="product_reviews_section" className="border-t border-rose-100 bg-stone-50/50 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-rose-100 pb-4 mb-6 gap-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2 animate-fadeIn">
                <Sparkles className="w-4 h-4 text-rose-500" />
                Verified Buyer Reviews ({productReviews.length})
              </h3>
              <p className="text-stone-500 text-[10px] uppercase font-bold tracking-wider mt-0.5">
                Authentic customer love notes &amp; photos for {product.title}
              </p>
            </div>
            
            <button
              type="button"
              onClick={() => setIsWritingReview(!isWritingReview)}
              className="inline-flex items-center gap-1.5 self-start md:self-auto bg-stone-900 hover:bg-stone-850 text-stone-100 px-4 py-2 rounded-xl text-xs font-bold transition duration-200 shadow-sm"
            >
              {isWritingReview ? "Cancel Review" : "Write a Verified Review"}
            </button>
          </div>

          {/* Write Review Form */}
          {isWritingReview && (
            <div className="bg-white border border-rose-100 rounded-2xl p-5 mb-6 shadow-sm animate-scaleUp">
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Aliza J."
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-850 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs font-semibold"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1.5">
                      Your Rating (Stars)
                    </label>
                    <div className="flex items-center space-x-1.5 h-10">
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const isHighlighted = reviewerHoveredStar !== null 
                          ? starValue <= reviewerHoveredStar 
                          : starValue <= reviewerRating;
                        return (
                          <button
                            key={starValue}
                            type="button"
                            onMouseEnter={() => setReviewerHoveredStar(starValue)}
                            onMouseLeave={() => setReviewerHoveredStar(null)}
                            onClick={() => setReviewerRating(starValue)}
                            className="focus:outline-none transition-transform active:scale-125 cursor-pointer"
                          >
                            <Star 
                              className={`w-6 h-6 transition-colors duration-150 ${
                                isHighlighted 
                                  ? 'fill-amber-400 text-amber-400' 
                                  : 'text-stone-300 hover:text-stone-400'
                              }`} 
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1.5">
                      Optional Image URL
                    </label>
                    <input
                      type="url"
                      placeholder="e.g., https://images.unsplash.com/..."
                      value={reviewerPhoto}
                      onChange={(e) => setReviewerPhoto(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-850 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs font-medium"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 p-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100/70 text-rose-700 text-[10px] font-extrabold cursor-pointer transition w-full justify-center">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              if (event.target?.result && typeof event.target.result === 'string') {
                                setReviewerPhoto(event.target.result);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <span>Upload Review Photo From Gallery</span>
                    </label>
                  </div>
                </div>

                {reviewerPhoto && (
                  <div className="p-2 border border-stone-150 rounded-xl max-w-[140px] relative bg-stone-50">
                    <p className="text-[8px] text-stone-400 font-bold uppercase mb-1">Attached Image</p>
                    <img src={reviewerPhoto} className="h-16 w-full object-cover rounded-md" alt="" />
                    <button 
                      type="button" 
                      onClick={() => setReviewerPhoto('')}
                      className="absolute -top-1.5 -right-1.5 p-0.5 bg-stone-900 text-white rounded-full text-[8px] hover:bg-red-500 transition"
                    >
                      ✕
                    </button>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1.5">
                    Your Review Feedback
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe item quality, design details, premium package unwrapping feeling..."
                    value={reviewerComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-850 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs font-normal"
                  />
                </div>

                {reviewSuccess && (
                  <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-xs font-bold text-center">
                    ✓ Thank you! Your verified review was published instantly.
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsWritingReview(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-stone-500 hover:bg-stone-100 border border-stone-200 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-bold transition shadow-sm"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Product Reviews List Grid */}
          {productReviews.length === 0 ? (
            <div className="text-center py-8 bg-white border border-stone-200/60 rounded-2xl space-y-1.5">
              <span className="text-stone-300 block text-3xl">💝</span>
              <p className="font-serif text-xs font-bold text-stone-700">No reviews specifically submitted yet for this article</p>
              <p className="text-stone-400 text-[10px]">Be the first to share your experience with other Kashmiri buyers!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2">
              {productReviews.map((rev) => (
                <div key={rev.id} className="bg-white border border-stone-150 p-4 rounded-2xl flex flex-col justify-between space-y-3 shrink-0 hover:border-rose-200 transition-colors">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-full bg-rose-50 text-rose-700 border border-rose-100 font-bold flex items-center justify-center text-[10px]">
                          {rev.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">{rev.userName}</h4>
                          <span className="text-[9px] text-stone-400 font-mono">
                            {new Date(rev.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3 h-3 ${
                              i < rev.rating 
                                ? 'fill-amber-400 text-amber-400' 
                                : 'text-stone-200'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-stone-600 text-xs italic font-medium leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>

                  {rev.photoUrl && (
                    <div className="rounded-lg overflow-hidden border border-stone-100 max-h-32 bg-stone-50">
                      <img 
                        src={rev.photoUrl} 
                        alt="Customer upload" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
