import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Sparkles, ShoppingBag, Eye, ArrowRight, Tag } from 'lucide-react';
import { Product } from '../types';

interface SearchModalProps {
  products: Product[];
  onClose: () => void;
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product, options: Record<string, string>) => void;
}

export default function SearchModal({
  products,
  onClose,
  onSelectProduct,
  onAddToCart
}: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(10000);

  const inputRef = useRef<HTMLInputElement>(null);

  // Auto focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const popularKeywords = [
    'Preserved Rose',
    'I Love You',
    'Sterling Silver',
    'Couples Ring',
    'Velvet Box',
    'Golden Rose'
  ];

  // Filtering products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const handleQuickAdd = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultOptions: Record<string, string> = {};
    p.options.forEach(opt => {
      if (opt.type === 'select' && opt.values && opt.values.length > 0) {
        defaultOptions[opt.name] = opt.values[0];
      } else {
        defaultOptions[opt.name] = '';
      }
    });
    onAddToCart(p, defaultOptions);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-md flex justify-center items-start sm:items-center p-4 overflow-y-auto pt-10 sm:pt-4">
      <div className="bg-[#faf9f6] w-full max-w-2xl rounded-3xl overflow-hidden border border-rose-100 shadow-2xl flex flex-col max-h-[85vh] animate-scaleUp">
        
        {/* Search header bar */}
        <div className="p-5 border-b border-rose-100/60 flex items-center justify-between bg-white">
          <div className="flex items-center space-x-3 flex-1 mr-4">
            <Search className="w-5 h-5 text-rose-500 animate-pulse" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search preserved roses, standard 100 languages projection jewelry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200/80 rounded-xl px-4 py-2.5 text-sm text-stone-850 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
            />
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-50 rounded-full transition-transform duration-200 active:scale-90"
            title="Close Search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contents area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Popular searches suggestions row */}
          <div>
            <h4 className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2.5 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-rose-455 text-rose-500" />
              <span>Trending Key Searches</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {popularKeywords.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSearchQuery(item)}
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-rose-50 border border-rose-100/60 text-xs text-stone-700 hover:text-rose-600 font-medium transition cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Filters category row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {/* Category selection */}
            <div>
              <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Category Filter</label>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'jewelry-box', 'necklaces', 'rings', 'bracelets'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                      selectedCategory === cat
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-600 hover:bg-stone-55 border border-stone-150 hover:text-stone-800'
                    }`}
                  >
                    {cat === 'All' ? 'All Items' : cat.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Price slider */}
            <div>
              <div className="flex justify-between items-center text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-2">
                <span>Maximum Price Cap</span>
                <span className="text-rose-600 font-mono text-xs">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="500"
                max="10000"
                step="250"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
              />
            </div>
          </div>

          <hr className="border-rose-105 border-rose-100/60" />

          {/* Search Result display lists & matching grid */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-sm font-bold text-stone-800">
                Found {filteredProducts.length} Premium Gifts Match
              </h3>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-rose-600 text-[11px] font-bold hover:underline"
                >
                  Clear Entry
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-10 space-y-3 bg-white rounded-2xl border border-stone-100">
                <p className="text-stone-550 text-sm font-medium italic">No premium rose gifts match your filters.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setMaxPrice(10000); }}
                  className="text-stone-900 border border-stone-200 text-xs px-4 py-2 rounded-xl hover:bg-stone-50 font-black"
                >
                  Reset Search Criteria
                </button>
              </div>
            ) : (
              <div className="space-y-3 divide-y divide-stone-100">
                {filteredProducts.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => { onSelectProduct(p); onClose(); }}
                    className="flex justify-between items-center pt-3 first:pt-0 group hover:bg-rose-50/20 p-2 rounded-xl transition cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden border border-stone-100 bg-stone-50">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-serif text-xs font-bold text-stone-850 group-hover:text-rose-600 transition-colors line-clamp-1">
                          {p.title}
                        </h4>
                        <div className="flex items-center space-x-2 mt-0.5">
                          <span className="text-xs font-black text-stone-900">₹{p.price.toLocaleString('en-IN')}</span>
                          {p.originalPrice > p.price && (
                            <span className="text-[10px] text-stone-400 line-through">₹{p.originalPrice.toLocaleString('en-IN')}</span>
                          )}
                          <span className="text-[9px] bg-rose-50 text-rose-600 font-bold px-1.5 py-0.5 rounded uppercase">
                            {p.category.replace('-', ' ')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); onSelectProduct(p); onClose(); }}
                        className="bg-stone-100 hover:bg-stone-200 text-stone-800 p-2 rounded-xl"
                        title="View customized details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleQuickAdd(p, e)}
                        className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-1.5 rounded-xl text-[10px] font-bold flex items-center space-x-1 transition active:scale-95"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Secure shopping badge details inside search */}
        <div className="bg-stone-50 px-6 py-4 border-t border-stone-150 flex justify-between items-center text-[10px] text-stone-500">
          <span className="flex items-center space-x-1 font-semibold">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>Fully Secure 256-bit SSL Retail encryption</span>
          </span>
          <span className="font-bold underline cursor-pointer" onClick={() => { setSearchQuery('Rose Box'); }}>
            View Preserved Flower Sets <ArrowRight className="inline w-3 h-3" />
          </span>
        </div>

      </div>
    </div>
  );
}
