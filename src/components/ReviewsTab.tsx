import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Send, BadgeCheck, Search, Filter, Sparkles, CheckCircle2, Instagram } from 'lucide-react';
import { Product, Review } from '../types';

interface ReviewsTabProps {
  products: Product[];
  reviews: Review[];
  onAddReview: (review: Review) => void;
}

export default function ReviewsTab({ products, reviews, onAddReview }: ReviewsTabProps) {
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | 'all'>('all');

  // Form State
  const [targetProductId, setTargetProductId] = useState(products[0]?.id || '');
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Review Stories Play state
  const [activeStoryIndex, setActiveStoryIndex] = useState<number>(0);
  const [isStoryModalOpen, setIsStoryModalOpen] = useState<boolean>(false);
  const [storyProgress, setStoryProgress] = useState<number>(0);
  const [isStoryPaused, setIsStoryPaused] = useState<boolean>(false);

  // Auto-advance reviews story progress
  useEffect(() => {
    if (reviews.length === 0 || isStoryPaused || !isStoryModalOpen) return;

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
  }, [reviews.length, isStoryPaused, isStoryModalOpen, activeStoryIndex]);

  // Reset progress when index changes manually
  useEffect(() => {
    setStoryProgress(0);
  }, [activeStoryIndex]);

  const indexToProgressWidth = (idx: number) => {
    if (idx < activeStoryIndex) return '100%';
    if (idx === activeStoryIndex) return `${storyProgress}%`;
    return '0%';
  };

  // Derive Reviews metrics
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1) 
    : '5.0';

  const starBreakdown = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length,
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: targetProductId,
      userName: userName.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
      verified: true, // Auto verified as they are submitting on the live site
      photoUrl: photoUrl.trim() || undefined,
    };

    onAddReview(newReview);
    
    // Reset secondary input fields but keep name if they write another
    setComment('');
    setPhotoUrl('');
    setRating(5);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 4500);
  };

  // Filter and search logic
  const filteredReviews = reviews.filter(rev => {
    const matchesSearch = 
      rev.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rev.comment.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRating = selectedRatingFilter === 'all' || rev.rating === selectedRatingFilter;
    
    return matchesSearch && matchesRating;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn" id="reviews_hub_root">
      
      {/* Upper Title Block */}
      <div className="text-center space-y-3">
        <span className="text-[10px] uppercase font-bold text-pink-600 tracking-widest bg-pink-50 px-3 py-1 rounded-full inline-block">
          💝 Verified Purchaser Hub
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight">
          Client Reviews &amp; Feedback
        </h2>
        <p className="text-stone-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Read transparent reviews from our Kashmiri accessory lovers, or publish your own opinion on our fast priority deliveries!
        </p>
      </div>

      {/* Dynamic Client Story Highlights Lane */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/60 shadow-3xs space-y-4 max-w-4xl mx-auto text-center" id="reviews_tab_highlights_panel">
        <div>
          <span className="inline-flex items-center space-x-1 bg-pink-50 border border-pink-100/65 text-pink-700 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider animate-fadeIn">
            <Instagram className="w-3 h-3 text-pink-600 animate-pulse" />
            <span>KASHMIRI CLIENT STORY ALBUM</span>
          </span>
          <h3 className="font-serif text-xl font-black text-stone-900 mt-2">
            Tap to Watch Verified Delivery Reviews
          </h3>
          <p className="text-stone-400 text-xs mt-0.5">
            Real customer clips, product sparkles, and direct high-gloss, anti-tarnish feedback.
          </p>
        </div>

        {/* Story Lane */}
        <div className="flex justify-center flex-wrap gap-5 pt-2">
          {reviews.map((rev, idx) => {
            const initials = rev.userName ? rev.userName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'PA';
            return (
              <button
                key={rev.id}
                type="button"
                onClick={() => {
                  setActiveStoryIndex(idx);
                  setIsStoryModalOpen(true);
                }}
                className="flex flex-col items-center space-y-1.5 focus:outline-none group cursor-pointer"
              >
                <div className="relative p-[2.5px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-550 to-purple-600 transition duration-300 transform group-hover:scale-105 active:scale-95 shadow-2xs">
                  <div className="bg-white p-[2px] rounded-full">
                    {rev.photoUrl ? (
                      <img 
                        src={rev.photoUrl} 
                        alt={rev.userName} 
                        className="w-14 h-14 object-cover rounded-full" 
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-14 h-14 bg-pink-50 rounded-full flex items-center justify-center font-bold text-xs text-pink-600 border border-pink-100 uppercase">
                        {initials}
                      </div>
                    )}
                  </div>
                  <span className="absolute -bottom-1 left-7 transform -translate-x-1/2 bg-rose-600 text-[8px] font-black text-white px-1.5 py-0.5 rounded-full scale-90 tracking-widest shadow-xs">
                    STORY
                  </span>
                </div>
                <span className="text-[10px] font-bold text-stone-700 max-w-[70px] truncate leading-tight mt-1 text-center">
                  {rev.userName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Layout for Forms, Metrics & Search lists */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Submit a Review & Statistics Sheet */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Metrics Widget */}
          <div className="bg-white rounded-3xl border border-stone-200/60 p-6 shadow-xs space-y-4">
            <h4 className="font-serif text-base font-bold text-stone-900">
              Pinkaura Rating Scorecard
            </h4>
            
            <div className="flex items-center space-x-4">
              <div className="text-center bg-stone-50 rounded-2xl px-5 py-4 border border-stone-100">
                <span className="text-3xl font-black text-stone-900 font-mono block leading-none">
                  {averageRating}
                </span>
                <span className="text-[9px] text-stone-400 font-bold uppercase mt-1 block">out of 5.0</span>
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-500">
                  Based on <strong className="text-stone-850">{totalReviews} trusted feedback</strong> logs.
                </p>
              </div>
            </div>

            {/* Distribution chart list */}
            <div className="space-y-2 pt-2 border-t border-stone-100 text-[11px] font-medium text-stone-600">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = starBreakdown[stars as keyof typeof starBreakdown] || 0;
                const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                return (
                  <div key={stars} className="flex items-center space-x-3">
                    <span className="w-10 text-stone-500 flex items-center font-bold">
                      {stars} <Star className="w-3 h-3 fill-stone-400 text-stone-400 ml-1 inline" />
                    </span>
                    <div className="flex-1 bg-stone-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-amber-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-8 text-right font-mono text-stone-400">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form to submit review */}
          <div className="bg-stone-900 text-white rounded-3xl p-6 md:p-8 space-y-6 shadow-md border border-stone-800">
            <div>
              <div className="flex items-center space-x-2 text-pink-400 text-xs font-bold uppercase tracking-widest mb-1.5">
                <Sparkles className="w-4 h-4 text-pink-400 animate-pulse" />
                <span>Write a Brand New Review</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-100">
                Share Your Live Experience
              </h3>
              <p className="text-stone-400 text-[11px] leading-relaxed mt-1">
                Your review helps Mashreen select the perfect premium accessory collections and preserves Kashmiri client feedback.
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs font-medium text-stone-300">
              {/* Product Select Option */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1.5">
                  Which accessory did you purchase?
                </label>
                <select
                  value={targetProductId}
                  onChange={(e) => setTargetProductId(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:ring-1 focus:ring-pink-400 text-xs font-semibold"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id} className="text-stone-900 bg-white">
                      {p.title} (${p.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Name & Star rating */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1.5">
                    Your Name / Nickname
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Heena K."
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-stone-850 border border-stone-700 rounded-xl px-3.5 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-pink-400 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1.5">
                    Star Selection
                  </label>
                  <div className="flex items-center space-x-1.5 h-10 mt-1">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isHighlighted = hoveredStar !== null 
                        ? starValue <= hoveredStar 
                        : starValue <= rating;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onMouseEnter={() => setHoveredStar(starValue)}
                          onMouseLeave={() => setHoveredStar(null)}
                          onClick={() => setRating(starValue)}
                          className="focus:outline-none transition-transform active:scale-125 cursor-pointer"
                        >
                          <Star 
                            className={`w-6 h-6 transition-colors duration-150 ${
                              isHighlighted 
                                ? 'fill-amber-400 text-amber-400' 
                                : 'text-stone-600 hover:text-stone-500'
                            }`} 
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Optional photo input */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1.5">
                  Optional Picture URL
                </label>
                <input
                  type="url"
                  placeholder="Paste premium look or watch image link..."
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  className="w-full bg-stone-850 border border-stone-700 rounded-xl px-3.5 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-pink-400 text-xs font-normal"
                />
              </div>

              {/* Text comment box */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1.5">
                  Your Review Comment / Feedback
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share details on the tarnish durability, sparkles under light, or gift box luxury wrapper elegance..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-stone-850 border border-stone-700 rounded-xl px-3.5 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-pink-400 text-xs font-normal leading-relaxed"
                />
              </div>

              {showSuccess && (
                <div className="bg-green-950/80 border border-green-800 text-green-300 p-3 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-1.5 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span>Review published instantly! Reflected on the live dashboard.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-pink-600 hover:bg-pink-700 text-white font-extrabold py-3.5 rounded-xl uppercase tracking-wider transition-all duration-300 transform active:scale-98 cursor-pointer flex items-center justify-center space-x-2 shadow-md hover:shadow-pink-900/30"
              >
                <span>Publish Premium Review</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Right Side: Search and Reviews feed list */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Filtering row */}
          <div className="bg-white rounded-2xl border border-stone-200/60 p-4 shadow-3xs flex flex-col sm:flex-row items-center gap-3 justify-between">
            
            {/* Live Search bar */}
            <div className="relative w-full sm:max-w-xs">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search reviewer or comment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-stone-50 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-stone-800 placeholder-stone-400 border border-stone-200/80 focus:outline-none focus:border-pink-500 font-medium"
              />
            </div>

            {/* Filter buttons star */}
            <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto shrink-0 pb-1 sm:pb-0">
              <div className="text-stone-400 mr-1 hidden sm:flex items-center">
                <Filter className="w-3.5 h-3.5" />
              </div>
              
              <button
                onClick={() => setSelectedRatingFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                  selectedRatingFilter === 'all'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                }`}
              >
                All
              </button>

              {[5, 4, 3].map((num) => (
                <button
                  key={num}
                  onClick={() => setSelectedRatingFilter(num)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-0.5 cursor-pointer ${
                    selectedRatingFilter === num
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                  }`}
                >
                  <span>{num}</span>
                  <Star className="w-3 h-3 fill-current" />
                </button>
              ))}
            </div>
          </div>

          {/* Review items count label */}
          <div className="flex justify-between items-center px-1 text-xs text-stone-500">
            <span>Showing <strong className="text-stone-800 font-bold">{filteredReviews.length} matching reviews</strong></span>
            <span>Sorted by: Newest First</span>
          </div>

          {/* Actual items card container */}
          <div className="space-y-4 max-h-[720px] overflow-y-auto pr-1">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-16 bg-stone-50 rounded-3xl border border-dashed border-stone-200 space-y-2">
                <MessageSquare className="w-8 h-8 text-stone-300 mx-auto" />
                <h5 className="font-serif text-sm font-bold text-stone-700">No matching reviews discovered</h5>
                <p className="text-stone-400 text-[11px]">Keep your filters or search keywords more general and try again.</p>
              </div>
            ) : (
              filteredReviews.map((rev) => {
                const correspondingProduct = products.find(p => p.id === rev.productId);
                return (
                  <div
                    key={rev.id}
                    className="bg-white rounded-3xl p-5 border border-stone-150 shadow-3xs space-y-3.5 hover:border-pink-200 transition-all duration-200"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-full bg-stone-900 text-pink-300 font-bold flex items-center justify-center text-xs border border-stone-850 shrink-0">
                          {rev.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 flex-wrap">
                            <h5 className="font-serif text-xs font-black text-stone-900">{rev.userName}</h5>
                            {rev.verified && (
                              <span className="bg-pink-50 text-pink-700 text-[8px] font-extrabold px-1.5 py-0.5 rounded-full flex items-center space-x-0.5 uppercase tracking-wider border border-pink-100">
                                <BadgeCheck className="w-2.5 h-2.5 text-pink-500 fill-pink-100" />
                                <span>Verified Kashmiri Buyer</span>
                              </span>
                            )}
                          </div>
                          <span className="text-[9px] text-stone-400 font-mono">
                            {new Date(rev.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>

                      {/* Display star ratings */}
                      <div className="flex space-x-0.5 shrink-0">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating 
                                ? 'fill-amber-400 text-amber-400' 
                                : 'text-stone-200'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review text */}
                    <p className="text-stone-700 text-xs sm:text-xs leading-relaxed font-sans font-medium whitespace-pre-wrap">
                      "{rev.comment}"
                    </p>

                    {/* Associated Product tag */}
                    {correspondingProduct && (
                      <div className="flex items-center space-x-2 bg-stone-55 text-[10px] text-stone-500 p-2 rounded-xl border border-stone-100">
                        <span className="text-stone-400 font-bold uppercase tracking-wider">Bought:</span>
                        <span className="text-stone-800 font-bold hover:underline cursor-pointer truncate">
                          {correspondingProduct.title}
                        </span>
                      </div>
                    )}

                    {/* Optional photo showcase */}
                    {rev.photoUrl && (
                      <div className="mt-2 text-left relative group">
                        <img 
                          src={rev.photoUrl} 
                          alt="Customer uploaded review lookup" 
                          referrerPolicy="no-referrer"
                          className="max-h-48 rounded-xl object-cover border border-stone-150 shadow-3xs hover:opacity-95 transition cursor-zoom-in"
                          onError={(e) => {
                            // Hide image if URL is broken or blocked
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}

                  </div>
                );
              })
            )}
          </div>

        </div>

      </div>

      {/* 4.1 THEATRICAL IMMERSIVE INSTAGRAM STORY MODAL */}
      {isStoryModalOpen && reviews.length > 0 && (
        <div 
          className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn"
          id="reviews-immersive-story-modal-tab"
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
                  <div className="text-center w-full">
                    <span className="text-[10px] text-white/70 block mb-2 font-semibold">Matched Product: {correspondingProduct.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsStoryModalOpen(false);
                        const anchor = document.getElementById('catalog_grid_anchor') || document.getElementById('reviews_hub_root');
                        if (anchor) anchor.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-white hover:bg-rose-50 text-stone-900 hover:text-rose-600 font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-md transition-all duration-300 transform active:scale-95 cursor-pointer flex items-center justify-center space-x-1.5 pointer-events-auto"
                    >
                      <span>Show Shop Catalog</span>
                      <span>→</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsStoryModalOpen(false);
                      const anchor = document.getElementById('catalog_grid_anchor') || document.getElementById('reviews_hub_root');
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

    </div>
  );
}
