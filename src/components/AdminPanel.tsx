import React, { useState } from 'react';
import { 
  Users, IndianRupee, Percent, Star, 
  Trash2, Edit, Plus, Check, ClipboardList, Package, 
  Tag, AlertCircle, TrendingUp, BarChart2, Eye, X,
  Lock, LogOut, Image, Upload
} from 'lucide-react';
import { Product, Order, Review, Coupon, Category } from '../types';

const STOCK_GALLERY_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=400',
    label: 'Velvet Pink Rose Box'
  },
  {
    url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400',
    label: 'Golden Eternal Rose'
  },
  {
    url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400',
    label: 'Silver Rose Jewelry Pendant'
  },
  {
    url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400',
    label: 'Precious Silver Ring set'
  },
  {
    url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=400',
    label: 'Bridal Solitaire Rings'
  },
  {
    url: 'https://images.unsplash.com/photo-1549439602-43ebca2327af?auto=format&fit=crop&q=80&w=400',
    label: 'Red Velvet Gift Package & Petals'
  },
  {
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    label: 'Gourmet Luxury Chocolate Gift Box'
  },
  {
    url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=400',
    label: 'Bespoke Premium Presentation Bag'
  }
];

interface AdminPanelProps {
  products: Product[];
  categories: Category[];
  orders: Order[];
  reviews: Review[];
  coupons: Coupon[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onDeleteProduct: (productId: string) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onAddCategory: (category: Category) => void;
  onUpdateCategory: (category: Category) => void;
  onDeleteCategory: (catId: string) => void;
  onAddCoupon: (coupon: Coupon) => void;
  onToggleCouponActive: (code: string) => void;
  onDeleteCoupon: (code: string) => void;
  onUpdateReview?: (review: Review) => void;
  onDeleteReview?: (reviewId: string) => void;
  onAddReview?: (review: Review) => void;
  limitedOfferText: string;
  onUpdateLimitedOffer: (text: string) => void;
  midnightSaleText: string;
  onUpdateMidnightSale: (text: string) => void;
  onLogout?: () => void;
}

export default function AdminPanel({
  products,
  categories = [],
  orders,
  reviews,
  coupons,
  onUpdateOrderStatus,
  onDeleteProduct,
  onAddProduct,
  onUpdateProduct,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  onAddCoupon,
  onToggleCouponActive,
  onDeleteCoupon,
  onUpdateReview,
  onDeleteReview,
  onAddReview,
  limitedOfferText,
  onUpdateLimitedOffer,
  midnightSaleText,
  onUpdateMidnightSale,
  onLogout
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'orders' | 'products' | 'categories' | 'coupons' | 'settings' | 'reviews'>('analytics');
  const [showStockGallery, setShowStockGallery] = useState<'product' | 'category' | null>(null);
  
  // Local temporary settings states
  const [tempOfferText, setTempOfferText] = useState(limitedOfferText);
  const [tempMidnightText, setTempMidnightText] = useState(midnightSaleText);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');
  
  // Coupon create form state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [newCouponVal, setNewCouponVal] = useState(0);
  const [newCouponMin, setNewCouponMin] = useState(0);

  // Product CRUD form state (for additions and edits)
  const [isEditingProduct, setIsEditingProduct] = useState<Product | null>(null);
  const [showAddProductForm, setShowAddProductForm] = useState(false);
  const [prodFormTitle, setProdFormTitle] = useState('');
  const [prodFormDesc, setProdFormDesc] = useState('');
  const [prodFormPrice, setProdFormPrice] = useState(39.99);
  const [prodFormOrigPrice, setProdFormOrigPrice] = useState(79.99);
  const [prodFormImg, setProdFormImg] = useState('');
  const [prodFormCategory, setProdFormCategory] = useState<string>('jewelry-box');
  const [prodFormIsInstagramTrending, setProdFormIsInstagramTrending] = useState(false);
  const [prodFormFeatures, setProdFormFeatures] = useState('');

  // Category CRUD Form State
  const [isEditingCategory, setIsEditingCategory] = useState<Category | null>(null);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [catFormId, setCatFormId] = useState('');
  const [catFormTitle, setCatFormTitle] = useState('');
  const [catFormDesc, setCatFormDesc] = useState('');
  const [catFormImage, setCatFormImage] = useState('');

  // Review CRUD Form State
  const [isEditingReview, setIsEditingReview] = useState<Review | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revFormId, setRevFormId] = useState('');
  const [revFormUserName, setRevFormUserName] = useState('');
  const [revFormRating, setRevFormRating] = useState(5);
  const [revFormComment, setRevFormComment] = useState('');
  const [revFormVerified, setRevFormVerified] = useState(true);
  const [revFormProductId, setRevFormProductId] = useState('');
  const [revFormPhotoUrl, setRevFormPhotoUrl] = useState('');
  const [showStockGalleryForReview, setShowStockGalleryForReview] = useState(false);

  // 1. Math Statistics calculations
  const totalRevenue = orders.reduce((sum, ord) => ord.status !== 'Cancelled' ? sum + ord.total : sum, 0);
  const totalOrdersCount = orders.length;
  const averageOrderVal = totalOrdersCount > 0 ? totalRevenue / totalOrdersCount : 0;
  const activeOffersCount = coupons.filter(c => c.isActive).length;

  // Form handlers
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    onAddCoupon({
      code: newCouponCode.trim().toUpperCase(),
      discountType: newCouponType,
      discountValue: newCouponVal,
      minPurchase: newCouponMin > 0 ? newCouponMin : undefined,
      isActive: true
    });

    setNewCouponCode('');
    setNewCouponVal(0);
    setNewCouponMin(0);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revFormUserName.trim() || !revFormComment.trim() || !revFormProductId) return;

    const targetReview: Review = {
      id: isEditingReview ? isEditingReview.id : `rev-${Date.now()}`,
      productId: revFormProductId,
      userName: revFormUserName.trim(),
      rating: revFormRating,
      comment: revFormComment.trim(),
      verified: revFormVerified,
      createdAt: isEditingReview ? isEditingReview.createdAt : new Date().toISOString(),
      photoUrl: revFormPhotoUrl.trim() || undefined
    };

    if (isEditingReview) {
      if (onUpdateReview) onUpdateReview(targetReview);
    } else {
      if (onAddReview) onAddReview(targetReview);
    }

    // Reset Form
    setIsEditingReview(null);
    setShowReviewForm(false);
    setRevFormId('');
    setRevFormUserName('');
    setRevFormRating(5);
    setRevFormComment('');
    setRevFormVerified(true);
    setRevFormProductId('');
    setRevFormPhotoUrl('');
  };

  const openEditReview = (rev: Review) => {
    setIsEditingReview(rev);
    setRevFormId(rev.id);
    setRevFormUserName(rev.userName);
    setRevFormRating(rev.rating);
    setRevFormComment(rev.comment);
    setRevFormVerified(rev.verified);
    setRevFormProductId(rev.productId);
    setRevFormPhotoUrl(rev.photoUrl || '');
    setShowReviewForm(true);
  };

  const openAddReviewForm = () => {
    setIsEditingReview(null);
    setRevFormId('');
    setRevFormUserName('');
    setRevFormRating(5);
    setRevFormComment('');
    setRevFormVerified(true);
    // select first product by default
    setRevFormProductId(products[0]?.id || '');
    setRevFormPhotoUrl('');
    setShowReviewForm(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodFormTitle.trim() || !prodFormImg.trim()) return;

    const feats = prodFormFeatures.split('\n').filter(line => line.trim() !== '');

    const productPayload: Product = {
      id: isEditingProduct?.id || `prod-${Math.floor(1000 + Math.random() * 9000)}`,
      title: prodFormTitle.trim(),
      description: prodFormDesc.trim(),
      price: Number(prodFormPrice),
      originalPrice: Number(prodFormOrigPrice),
      image: prodFormImg.trim(),
      images: [prodFormImg.trim()],
      rating: isEditingProduct?.rating || 4.8,
      reviewCount: isEditingProduct?.reviewCount || 0,
      inStock: isEditingProduct?.inStock || 100,
      category: prodFormCategory,
      isInstagramTrending: prodFormIsInstagramTrending,
      features: feats.length > 0 ? feats : ['Genuine premium selection', 'Luxurious gift presentation wrap included'],
      salePercentage: Number((((prodFormOrigPrice - prodFormPrice) / prodFormOrigPrice) * 100).toFixed(0)),
      options: isEditingProduct?.options || [
        { name: 'Metal Finish', type: 'select', values: ['Sterling Silver 925 Finish', '18K Gold Plated Finish'] },
        { name: 'Engraved Name', type: 'text', placeholder: 'Enter single name/date (Optional)' }
      ]
    };

    if (isEditingProduct) {
      onUpdateProduct(productPayload);
      setIsEditingProduct(null);
    } else {
      onAddProduct(productPayload);
      setShowAddProductForm(false);
    }

    // Reset forms
    setProdFormTitle('');
    setProdFormDesc('');
    setProdFormImg('');
    setProdFormFeatures('');
    setProdFormIsInstagramTrending(false);
  };

  const startEditProduct = (p: Product) => {
    setIsEditingProduct(p);
    setProdFormTitle(p.title);
    setProdFormDesc(p.description);
    setProdFormPrice(p.price);
    setProdFormOrigPrice(p.originalPrice);
    setProdFormImg(p.image);
    setProdFormCategory(p.category);
    setProdFormIsInstagramTrending(!!p.isInstagramTrending);
    setProdFormFeatures(p.features.join('\n'));
    setShowAddProductForm(true); // Open the details dialog form
  };

  const clickAddNewProduct = () => {
    setIsEditingProduct(null);
    setProdFormTitle('');
    setProdFormDesc('');
    setProdFormPrice(39.99);
    setProdFormOrigPrice(79.99);
    setProdFormImg('https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=400');
    setProdFormCategory('jewelry-box');
    setProdFormIsInstagramTrending(false);
    setProdFormFeatures('Genuine Premium Preserved Rose\nPersonalized projection metal details included\nLuxury velvet presentation packaging');
    setShowAddProductForm(true);
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catFormTitle.trim() || !catFormId.trim()) return;

    const categoryPayload: Category = {
      id: catFormId.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
      title: catFormTitle.trim(),
      desc: catFormDesc.trim(),
      image: catFormImage.trim() || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=300'
    };

    if (isEditingCategory) {
      onUpdateCategory(categoryPayload);
      setIsEditingCategory(null);
    } else {
      onAddCategory(categoryPayload);
    }

    setShowCategoryForm(false);
    setCatFormId('');
    setCatFormTitle('');
    setCatFormDesc('');
    setCatFormImage('');
  };

  const startEditCategory = (c: Category) => {
    setIsEditingCategory(c);
    setCatFormId(c.id);
    setCatFormTitle(c.title);
    setCatFormDesc(c.desc);
    setCatFormImage(c.image);
    setShowCategoryForm(true);
  };

  const clickAddNewCategory = () => {
    setIsEditingCategory(null);
    setCatFormId(`cat-${Math.floor(100+Math.random()*900)}`);
    setCatFormTitle('');
    setCatFormDesc('');
    setCatFormImage('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=300');
    setShowCategoryForm(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      
      {/* Upper Panel Title */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-stone-200 pb-6 mb-8 gap-4">
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <h2 className="font-serif text-3xl font-black text-stone-900 leading-tight">
              Pinkaura Creator Panel
            </h2>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto bg-stone-950 hover:bg-stone-900 text-stone-100 hover:text-rose-500 font-sans text-[11px] font-bold px-3.5 py-1.5 rounded-xl border border-stone-800 transition-all duration-200 shadow-sm"
                title="Lock control panel and require passcode again"
              >
                <Lock className="w-3.5 h-3.5 text-rose-400" />
                Lock Dashboard (Close Panel)
              </button>
            )}
          </div>
          <p className="text-stone-500 text-xs mt-1">
            Track customer volumes, alter delivery dispatch workflows, construct promos, and add catalog innovations instantly.
          </p>
        </div>

        {/* Tab switch button logs */}
        <div className="flex bg-stone-100 rounded-xl p-1 border border-stone-200/60 flex-wrap">
          <button
            onClick={() => setActiveSubTab('analytics')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'analytics'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            📊 Analytics Stats
          </button>
          <button
            onClick={() => setActiveSubTab('orders')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'orders'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            📋 Customer Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveSubTab('products')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'products'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            📦 Catalog Inventory
          </button>
          <button
            onClick={() => setActiveSubTab('categories')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'categories'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            📁 Shop Categories ({categories.length})
          </button>
          <button
            onClick={() => setActiveSubTab('coupons')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'coupons'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            🏷️ Promo Code Builder
          </button>
          <button
            onClick={() => setActiveSubTab('settings')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'settings'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            ⚙️ Store Settings
          </button>
          <button
            onClick={() => setActiveSubTab('reviews')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
              activeSubTab === 'reviews'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            📸 Kashmiri Stories ({reviews.length})
          </button>
        </div>
      </div>

      {/* SUBTAB 1: Analytics graph dashboards */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Quick Metrics Quad Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* Metric Card 1 */}
            <div className="bg-white p-5 rounded-3xl border border-stone-200/60 shadow-xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">Total Sales Revenue</span>
                <span className="text-2xl font-black text-rose-600 tracking-tight mt-1 block">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-green-600 font-bold block mt-1">✓ Safe and Cleared</span>
              </div>
              <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                <IndianRupee className="w-5 h-5" />
              </div>
            </div>

            {/* Metric Card 2 */}
            <div className="bg-white p-5 rounded-3xl border border-stone-200/60 shadow-xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">Total Orders Logged</span>
                <span className="text-2xl font-black text-stone-900 tracking-tight mt-1 block">
                  {totalOrdersCount}
                </span>
                <span className="text-[10px] text-stone-400 font-bold block mt-1">Pending dispatch: {orders.filter(o=>o.status==='Pending').length}</span>
              </div>
              <div className="p-3 bg-stone-50 text-stone-700 rounded-2xl">
                <ClipboardList className="w-5 h-5" />
              </div>
            </div>

            {/* Metric Card 3 */}
            <div className="bg-white p-5 rounded-3xl border border-stone-200/60 shadow-xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">Average Order (AOV)</span>
                <span className="text-2xl font-black text-stone-900 tracking-tight mt-1 block">
                  ₹{averageOrderVal.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-sky-600 font-bold block mt-1">↑ Strong Gift Bundling</span>
              </div>
              <div className="p-3 bg-sky-50 text-sky-600 rounded-2xl">
                <BarChart2 className="w-5 h-5" />
              </div>
            </div>

            {/* Metric Card 4 */}
            <div className="bg-white p-5 rounded-3xl border border-stone-200/60 shadow-xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">Active Promo Codes</span>
                <span className="text-2xl font-black text-stone-900 tracking-tight mt-1 block">
                  {activeOffersCount}
                </span>
                <span className="text-[10px] text-amber-600 font-bold block mt-1">Top coupon: KASHMIR</span>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                <Tag className="w-5 h-5" />
              </div>
            </div>
            
          </div>

          {/* Graphical Sales trend using high luxury raw SVG */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200/60 shadow-xs">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-100">
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-900">Weekly Checkout Sales Projections</h3>
                <p className="text-stone-400 text-xs">Simulated live conversions for Pinkaura Kashmir luxury ornaments.</p>
              </div>
              <div className="flex items-center space-x-1 text-xs text-rose-600 bg-rose-50 px-3 py-1 rounded-full font-bold">
                <TrendingUp className="w-4 h-4" />
                <span>+42.3% Conversion Traction</span>
              </div>
            </div>

            {/* Beautiful SVG graph */}
            <div className="h-64 w-full">
              <svg className="w-full h-full" viewBox="0 0 800 240" fill="none">
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(244, 63, 94, 0.3)" />
                    <stop offset="100%" stopColor="rgba(244, 63, 94, 0.0)" />
                  </linearGradient>
                </defs>
                
                {/* Grid guidelines */}
                <line x1="0" y1="40" x2="800" y2="40" stroke="#f4f4f5" strokeWidth="1" />
                <line x1="0" y1="90" x2="800" y2="90" stroke="#f4f4f5" strokeWidth="1" />
                <line x1="0" y1="140" x2="800" y2="140" stroke="#f4f4f5" strokeWidth="1" />
                <line x1="0" y1="190" x2="800" y2="190" stroke="#f4f4f5" strokeWidth="1" />

                {/* Shaded Area */}
                <path 
                  d="M 50 190 Q 150 150, 270 120 T 490 80 T 680 50 L 680 190 L 50 190 Z" 
                  fill="url(#salesGrad)" 
                />

                {/* Glowing Core Sales Line */}
                <path 
                  d="M 50 190 Q 150 150, 270 120 T 490 80 T 680 50" 
                  stroke="#f43f5e" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                />

                {/* Highlight circular nodes dots */}
                <circle cx="50" cy="190" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="2" />
                <circle cx="180" cy="148" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="2" />
                <circle cx="310" cy="115" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="2" />
                <circle cx="440" cy="85" r="5" fill="#f43f5e" stroke="#fff" strokeWidth="2" />
                <circle cx="680" cy="50" r="6" fill="#f43f5e" stroke="#fff" strokeWidth="2" className="animate-ping" />

                {/* Labels */}
                <text x="50" y="215" fill="#a1a1aa" fontSize="10" fontWeight="605" textAnchor="middle">Mon</text>
                <text x="180" y="215" fill="#a1a1aa" fontSize="10" fontWeight="605" textAnchor="middle">Tue</text>
                <text x="310" y="215" fill="#a1a1aa" fontSize="10" fontWeight="605" textAnchor="middle">Wed</text>
                <text x="440" y="215" fill="#a1a1aa" fontSize="10" fontWeight="605" textAnchor="middle">Thu</text>
                <text x="560" y="215" fill="#a1a1aa" fontSize="10" fontWeight="605" textAnchor="middle">Fri</text>
                <text x="680" y="215" fill="#a1a1aa" fontSize="10" fontWeight="605" textAnchor="middle">Weekend Peak</text>

                <text x="730" y="55" fill="#18181b" fontSize="12" fontWeight="bold">₹64,489</text>
              </svg>
            </div>
          </div>

        </div>
      )}

      {/* SUBTAB 2: Masters orders grid */}
      {activeSubTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-stone-200/60 shadow-xs overflow-hidden animate-fadeIn">
          <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">Total Store Registry Orders</h3>
              <p className="text-stone-400 text-xs">Change payment and transport parameters in real time.</p>
            </div>
            <span className="bg-stone-900 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
              {orders.length} Placed Transactions
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="p-16 text-center space-y-3">
              <ClipboardList className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-serif text-md font-semibold text-stone-850">No customer orders recorded yet.</p>
              <p className="text-stone-400 text-xs max-w-sm mx-auto">
                Orders will instantly record here with custom engraving requirements the moment customers checkout.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100 text-stone-400 font-bolduppercase tracking-wider">
                    <th className="p-4 uppercase text-[10px] text-stone-400">Order ID</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Buyer</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Ordered Item details</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400 font-bold">Total Cost</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Dispatch Status</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Date Placed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-medium text-stone-700">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-stone-50/75 transition-colors">
                      <td className="p-4 font-mono font-black text-rose-600 font-bold">{ord.id}</td>
                      <td className="p-4">
                        <div className="font-bold text-stone-850">{ord.customerName}</div>
                        <div className="text-[10px] text-stone-400 mt-0.5">{ord.customerEmail}</div>
                        <div className="text-[10px] text-stone-400">{ord.customerPhone}</div>
                      </td>
                      <td className="p-4 max-w-xs space-y-1">
                        {ord.items.map((item, id) => (
                          <div key={id} className="bg-stone-50 p-1.5 rounded border border-stone-150/60 leading-normal">
                            <span className="font-bold text-stone-800">{item.quantity}x {item.product.title.split(' ')[0]} ...</span>
                            {Object.entries(item.selectedOptions).map(([k, v]) => {
                              if (!v) return null;
                              return <span key={k} className="block text-[10px] text-rose-500">• {k}: {v}</span>;
                            })}
                          </div>
                        ))}
                      </td>
                      <td className="p-4 font-bold text-stone-900 font-mono">₹{ord.total.toLocaleString('en-IN')}</td>
                      <td className="p-4">
                        <select
                          value={ord.status}
                          onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as Order['status'])}
                          className={`p-1.5 rounded-lg border text-[11px] font-bold focus:outline-none ${
                            ord.status === 'Pending' ? 'bg-amber-55 bg-amber-50 text-amber-800 border-amber-200' :
                            ord.status === 'Processed' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                            ord.status === 'Shipped' ? 'bg-indigo-50 text-indigo-800 border-indigo-200' :
                            ord.status === 'Delivered' ? 'bg-green-50 text-green-800 border-green-205' :
                            'bg-red-50 text-red-800 border-red-200'
                          }`}
                        >
                          <option value="Pending">🕒 Pending</option>
                          <option value="Processed">💐 Processed</option>
                          <option value="Shipped">✈️ Shipped</option>
                          <option value="Delivered">✓ Delivered</option>
                          <option value="Cancelled">❌ Cancelled</option>
                        </select>
                      </td>
                      <td className="p-4 text-stone-400 font-mono text-[10px]">
                        {new Date(ord.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: Product Inventory Database */}
      {activeSubTab === 'products' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="bg-white p-5 rounded-3xl border border-stone-200/60 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">Registered Store Inventory</h3>
              <p className="text-stone-400 text-xs">Introduce custom curated listings or adjust prices immediately.</p>
            </div>
            
            <button
              onClick={clickAddNewProduct}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 px-5 rounded-2xl text-xs flex items-center justify-center space-x-1.5 transition active:scale-95 cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Innovate Item</span>
            </button>
          </div>

          {/* Form Modal popup inside Admin for Product Add/Edit */}
          {showAddProductForm && (
            <div className="bg-stone-50 rounded-3xl border border-rose-250 p-6 shadow-md animate-scaleUp">
              <div className="flex justify-between items-center mb-6 border-b border-rose-100 pb-2">
                <h4 className="font-serif text-md font-bold text-stone-900 flex items-center space-x-1.5">
                  <Package className="w-4 h-4 text-rose-500" />
                  <span>{isEditingProduct ? 'Modify Registered Listing' : 'Introduce New Gift Proposal'}</span>
                </h4>
                <button 
                  onClick={() => setShowAddProductForm(false)} 
                  className="p-1 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleProductSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                      Product Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Preserved Silver Rose Box"
                      value={prodFormTitle}
                      onChange={(e) => setProdFormTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                      Listing Primary Image (URL or uploaded file)
                    </label>
                    <div className="space-y-2">
                      <input
                        type="text"
                        required
                        placeholder="Image URL or uploaded file data"
                        value={prodFormImg}
                        onChange={(e) => setProdFormImg(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500"
                      />
                      <div className="flex flex-wrap gap-2">
                        <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100/70 text-rose-700 text-[10px] font-bold cursor-pointer transition">
                          <Upload className="w-3 h-3 text-rose-500" />
                          <span>From Device Gallery</span>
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
                                    setProdFormImg(event.target.result);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowStockGallery('product')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 text-[10px] font-bold transition"
                        >
                          <Image className="w-3 h-3 text-stone-400" />
                          <span>Stock Preset Images</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                    Detailed Product Narrative Description
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide a wonderful narrative style summary..."
                    value={prodFormDesc}
                    onChange={(e) => setProdFormDesc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-medium focus:outline-none focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                      Product Sale Price (₹)
                    </label>
                    <input
                      type="number"
                      step="1"
                      required
                      value={prodFormPrice}
                      onChange={(e) => setProdFormPrice(Number(e.target.value))}
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                      Original Benchmark Price (₹)
                    </label>
                    <input
                      type="number"
                      step="1"
                      required
                      value={prodFormOrigPrice}
                      onChange={(e) => setProdFormOrigPrice(Number(e.target.value))}
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                      Category Classification
                    </label>
                    <select
                      value={prodFormCategory}
                      onChange={(e) => setProdFormCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-2xl flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="isInstagramTrending"
                    checked={prodFormIsInstagramTrending}
                    onChange={(e) => setProdFormIsInstagramTrending(e.target.checked)}
                    className="w-4 h-4 text-rose-600 border-stone-250 rounded focus:ring-rose-500 cursor-pointer"
                  />
                  <label htmlFor="isInstagramTrending" className="text-xs font-bold text-stone-700 cursor-pointer flex items-center space-x-1.5 select-none">
                    <span>🔥 Mark as Instagram Trending Product</span>
                    <span className="text-[9px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold animate-pulse">Hot on Insta</span>
                  </label>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                    Quality Bullet Features (Line-separated)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Genuine Preserved Eternal Hydrangea&#10;Includes 925 Sterling Silver neck ornament&#10;Satin gift boxes"
                    value={prodFormFeatures}
                    onChange={(e) => setProdFormFeatures(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-medium focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddProductForm(false)}
                    className="px-5 py-2 border border-stone-200 hover:bg-white rounded-lg text-stone-600 text-xs font-bold transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-stone-900 hover:bg-stone-850 text-white rounded-lg text-xs font-bold transition flex items-center space-x-1 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>{isEditingProduct ? 'Publish Changes' : 'Publish Product'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table display listings */}
          <div className="bg-white rounded-3xl border border-stone-200/60 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100 text-stone-400 font-bold uppercase tracking-wider">
                    <th className="p-4 uppercase text-[10px] text-stone-400">Thumbnail</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Title</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Category</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Prices</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Action Keys</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-medium text-stone-700">
                  {products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="p-4">
                        <img 
                          src={prod.image} 
                          alt="" 
                          className="w-12 h-12 object-cover rounded-xl border border-stone-200 flex-shrink-0"
                        />
                      </td>
                      <td className="p-4 max-w-xs font-bold text-stone-850">{prod.title}</td>
                      <td className="p-4 text-rose-600 font-bold uppercase text-[10px]">{prod.category}</td>
                      <td className="p-4">
                        <span className="font-bold text-stone-900">₹{prod.price.toLocaleString('en-IN')}</span>
                        <span className="block text-stone-400 line-through text-[10px]">₹{prod.originalPrice.toLocaleString('en-IN')}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => startEditProduct(prod)}
                            className="p-1 px-2.5 bg-stone-50 border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg text-xs font-semibold flex items-center space-x-1"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Modify</span>
                          </button>
                          <button
                            onClick={() => onDeleteProduct(prod.id)}
                            className="p-1 px-2.5 bg-red-50 border border-red-100 text-red-600 hover:text-red-700 hover:bg-red-100 rounded-lg text-xs font-semibold flex items-center space-x-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* SUBTAB: Categories Management */}
      {activeSubTab === 'categories' && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-50 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center space-x-2">
                <span>📁 Shop Categories catalog</span>
                <span className="text-xs bg-rose-50 text-rose-600 px-2.5 py-0.5 rounded-full font-sans uppercase font-black tracking-wide">
                  {categories.length} configured
                </span>
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Customize premium collection categories. Add specific pictures, details, and identifier keys.
              </p>
            </div>
            
            <button
              onClick={clickAddNewCategory}
              className="bg-stone-900 hover:bg-rose-500 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition duration-200 transform active:scale-95 flex items-center justify-center space-x-1.5 shrink-0 shadow-xs cursor-pointer font-sans"
            >
              <Plus className="w-4 h-4" />
              <span>Configure New Category</span>
            </button>
          </div>

          {/* Form Modal popup inside Admin for Category Add/Edit */}
          {showCategoryForm && (
            <div className="bg-stone-50 rounded-3xl border border-rose-200 p-6 shadow-md animate-scaleUp max-w-2xl mx-auto">
              <div className="flex justify-between items-center mb-6 border-b border-rose-100 pb-2">
                <h4 className="font-serif text-md font-bold text-stone-900 flex items-center space-x-1.5">
                  <ClipboardList className="w-4 h-4 text-rose-500" />
                  <span>{isEditingCategory ? 'Modify Existing Category' : 'Register New Collection Category'}</span>
                </h4>
                <button 
                  type="button"
                  onClick={() => setShowCategoryForm(false)} 
                  className="p-1 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCategorySubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1 font-sans">
                      Category Link ID / Match Key
                    </label>
                    <input
                      type="text"
                      required
                      disabled={!!isEditingCategory}
                      placeholder="e.g. crystal-chokers"
                      value={catFormId}
                      onChange={(e) => setCatFormId(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500 disabled:bg-stone-150 disabled:text-stone-400 font-sans"
                    />
                    <small className="text-[10px] text-stone-400 font-medium mt-1 block">
                      Matches the "category" value on products (lowercase, hyphen separated).
                    </small>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1 font-sans">
                      Display Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Crystal Chokers"
                      value={catFormTitle}
                      onChange={(e) => setCatFormTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500 font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1 font-sans">
                      Category Cover Image (URL or uploaded file)
                    </label>
                    <div className="space-y-2">
                      <input
                        type="text"
                        required
                        placeholder="Image URL or uploaded file data"
                        value={catFormImage}
                        onChange={(e) => setCatFormImage(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500 font-sans"
                      />
                      <div className="flex flex-wrap gap-2">
                        <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100/70 text-rose-700 text-[10px] font-bold cursor-pointer transition">
                          <Upload className="w-3 h-3 text-rose-500" />
                          <span>From Device Gallery</span>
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
                                    setCatFormImage(event.target.result);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowStockGallery('category')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 text-[10px] font-bold transition"
                        >
                          <Image className="w-3 h-3 text-stone-400" />
                          <span>Stock Preset Images</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1 font-sans">
                      Summary Subtitle
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Luxurious Sets"
                      value={catFormDesc}
                      onChange={(e) => setCatFormDesc(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-rose-500 font-sans"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t border-rose-50">
                  <button
                    type="button"
                    onClick={() => setShowCategoryForm(false)}
                    className="px-4 py-2 border border-stone-200 text-stone-600 text-xs font-bold rounded-xl hover:bg-stone-50 cursor-pointer font-sans"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-2 text-xs font-bold rounded-xl shadow-xs transition duration-200 cursor-pointer font-sans"
                  >
                    {isEditingCategory ? 'Update Category' : 'Create Category'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table list of categories */}
          <div className="bg-white rounded-3xl border border-stone-200/60 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100 text-stone-400 font-bold uppercase tracking-wider font-sans">
                    <th className="p-4 uppercase text-[10px] font-bold">Preview Pitch</th>
                    <th className="p-4 uppercase text-[10px] font-bold">Title Label</th>
                    <th className="p-4 uppercase text-[10px] font-bold">Match Key / ID</th>
                    <th className="p-4 uppercase text-[10px] font-bold">Subtitle description</th>
                    <th className="p-4 uppercase text-[10px] font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-sans font-medium text-stone-700">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-rose-50/20 transition-colors">
                      <td className="p-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-stone-200 bg-stone-50">
                          <img 
                            src={cat.image} 
                            alt={cat.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover" 
                          />
                        </div>
                      </td>
                      <td className="p-4 font-serif text-sm font-bold text-stone-900">{cat.title}</td>
                      <td className="p-4">
                        <code className="bg-stone-105 bg-stone-100 text-rose-600 px-2 py-0.5 rounded text-[11px] font-mono font-semibold">
                          {cat.id}
                        </code>
                      </td>
                      <td className="p-4 text-stone-450 text-xs max-w-xs truncate font-sans text-stone-500">{cat.desc}</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => startEditCategory(cat)}
                            className="p-1.5 bg-stone-100 hover:bg-rose-50 hover:text-rose-600 text-stone-600 rounded-lg text-xs font-semibold flex items-center space-x-1 transition duration-200 cursor-pointer font-sans"
                            title="Edit Category Details"
                          >
                            <Edit className="w-3.5 h-3.5 animate-none" />
                            <span className="hidden md:inline">Edit</span>
                          </button>
                          
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete category "${cat.title}"? Products under "${cat.id}" category won't display properly unless updated.`)) {
                                onDeleteCategory(cat.id);
                              }
                            }}
                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-semibold flex items-center space-x-1 transition duration-200 cursor-pointer font-sans"
                            title="Delete category"
                          >
                            <Trash2 className="w-3.5 h-3.5 animate-none" />
                            <span className="hidden md:inline">Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: Coupon Promos management */}
      {activeSubTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
          
          {/* Coupon Generator Form tool */}
          <div className="bg-white p-5 rounded-3xl border border-stone-200/60 shadow-xs h-fit">
            <h3 className="font-serif text-md font-bold text-stone-900 mb-4 flex items-center space-x-1.5">
              <Percent className="w-4 h-4 text-rose-500" />
              <span>Create Coupon Parameters</span>
            </h3>

            <form onSubmit={handleCreateCoupon} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                  Coupon Code Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HAPPYDAY"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.replace(/\s+/g, '').toUpperCase())}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-bold focus:outline-none uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                    Coupon Type
                  </label>
                  <select
                    value={newCouponType}
                    onChange={(e) => setNewCouponType(e.target.value as 'percentage' | 'fixed')}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold focus:outline-none"
                  >
                    <option value="percentage">Percentage %</option>
                    <option value="fixed">Flat Cash Off ₹</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                    Discount Value
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newCouponVal || ''}
                    placeholder="e.g. 50"
                    onChange={(e) => setNewCouponVal(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-200 bg-white text-xs font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-stone-600 uppercase tracking-widest mb-1">
                  Minimum Purchase Trigger (₹) - Optional
                </label>
                <input
                  type="number"
                  placeholder="e.g. 50"
                  value={newCouponMin || ''}
                  onChange={(e) => setNewCouponMin(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-stone-900 hover:bg-stone-850 text-white font-bold rounded-xl text-xs shadow-sm transition cursor-pointer"
              >
                Register Promo Code
              </button>
            </form>
          </div>

          {/* Placed coupon code lists */}
          <div className="col-span-2 bg-white rounded-3xl border border-stone-200/60 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
              <span className="font-serif text-sm font-bold text-stone-900">Active Coupons Database</span>
              <span className="text-[10px] text-stone-500 font-bold uppercase">{coupons.length} Formats Registered</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100 text-stone-400 font-bold uppercase">
                    <th className="p-4 uppercase text-[10px] text-stone-400">Coupon Code</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Discount Formula</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Active Settings</th>
                    <th className="p-4 uppercase text-[10px] text-stone-400">Delete Key</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-medium text-stone-700">
                  {coupons.map((c) => (
                    <tr key={c.code} className="hover:bg-stone-50/50 transition-colors">
                      <td className="p-4">
                        <span className="font-mono font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                          {c.code}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-stone-850">
                        {c.discountType === 'percentage' ? `${c.discountValue}% Off Total` : `₹${c.discountValue.toLocaleString('en-IN')} Flat Cash Off`}
                        {c.minPurchase && <span className="block text-[10px] text-stone-400 mt-0.5">• Min purchase: ₹{c.minPurchase.toLocaleString('en-IN')}</span>}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => onToggleCouponActive(c.code)}
                          className={`p-1.5 px-3 rounded-lg text-[10px] font-extrabold uppercase ${
                            c.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-stone-200 text-stone-600'
                          }`}
                        >
                          {c.isActive ? '● Running' : '⚫ Paused'}
                        </button>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => onDeleteCoupon(c.code)}
                          className="p-1 px-2.5 bg-red-50 hover:bg-red-100 text-red-650 rounded-lg font-bold border border-red-100"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {activeSubTab === 'settings' && (
        <div className="bg-white rounded-3xl border border-stone-200/60 p-6 md:p-8 shadow-xs max-w-2xl mx-auto space-y-6">
          <div className="border-b border-stone-100 pb-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              ⚙️ Editable Promotional Banners
            </h3>
            <p className="text-stone-500 text-xs mt-1">
              Directly edit the active alert banners in real-time across the storefront and navigation bar.
            </p>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            onUpdateLimitedOffer(tempOfferText);
            onUpdateMidnightSale(tempMidnightText);
            setSettingsSavedMsg('✓ Storefront banner settings preserved successfully!');
            setTimeout(() => setSettingsSavedMsg(''), 4000);
          }} className="space-y-6">

            {/* Limited offer banner input */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Top Ticker / Limited Offer Alert Bar
              </label>
              <textarea
                rows={3}
                value={tempOfferText}
                onChange={(e) => setTempOfferText(e.target.value)}
                placeholder="Type top banner text..."
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs text-stone-800 font-medium font-sans"
              />
              <p className="text-[10px] text-stone-400 mt-1 font-sans">
                This resides at the absolute peak of the page on all view screens. Use code/markup as standard text.
              </p>
            </div>

            {/* Midnight rose countdown label input */}
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                Midnight Rose Sale Count Header Text
              </label>
              <input
                type="text"
                value={tempMidnightText}
                onChange={(e) => setTempMidnightText(e.target.value)}
                placeholder="Type sale title (e.g. Midnight Rose Sale : -50% OFF)"
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 text-xs text-stone-800 font-semibold font-sans"
              />
              <p className="text-[10px] text-stone-400 mt-1 font-sans">
                Displays within the glowing countdown badge near the hero illustration.
              </p>
            </div>

            {settingsSavedMsg && (
              <div className="bg-green-50 border border-green-150 rounded-xl p-3 text-green-800 text-xs font-semibold text-center animate-fadeIn">
                {settingsSavedMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-stone-900 hover:bg-stone-850 text-white font-bold rounded-xl text-xs shadow-sm transition-all duration-200 cursor-pointer"
            >
              Apply Banner Settings Across Storefront
            </button>
          </form>
        </div>
      )}

      {activeSubTab === 'reviews' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Header Action Row */}
          <div className="bg-white rounded-3xl border border-stone-200/60 p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest text-pink-600 bg-pink-50 border border-pink-100 px-2.5 py-0.5 rounded-full inline-block">
                Buyer Spotlight Management
              </span>
              <h3 className="font-serif text-xl font-bold text-stone-900 mt-1">
                Kashmiri Client Stories &amp; Reviews
              </h3>
              <p className="text-stone-500 text-xs mt-0.5">
                Designated board to customize, edit, or delete genuine client statements and photos showing up in the story bubbles.
              </p>
            </div>
            
            <button
              onClick={openAddReviewForm}
              className="inline-flex items-center space-x-1.5 bg-stone-900 hover:bg-stone-850 text-white rounded-xl px-4 py-2.5 text-xs font-bold transition shadow-xs cursor-pointer hover:shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Kashmiri Client Story</span>
            </button>
          </div>

          {/* Quick Mini Stats Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-stone-50 p-4 border border-stone-150 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Total Stories</span>
                <p className="text-2xl font-black text-stone-900 mt-1">{reviews.length}</p>
              </div>
              <div className="w-10 h-10 bg-white border border-stone-200/70 rounded-full flex items-center justify-center text-rose-500 text-xs">
                💬
              </div>
            </div>
            
            <div className="bg-stone-50 p-4 border border-stone-150 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Average Sentiment</span>
                <p className="text-2xl font-black text-stone-900 mt-1">
                  {(reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1)).toFixed(1)} ★
                </p>
              </div>
              <div className="w-10 h-10 bg-white border border-stone-200/70 rounded-full flex items-center justify-center text-amber-500 text-xs">
                ★
              </div>
            </div>

            <div className="bg-stone-50 p-4 border border-stone-150 rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Verified buyers</span>
                <p className="text-2xl font-black text-stone-900 mt-1">
                  {reviews.filter(r => r.verified).length} Active
                </p>
              </div>
              <div className="w-10 h-10 bg-white border border-stone-200/70 rounded-full flex items-center justify-center text-green-500 text-xs">
                ✓
              </div>
            </div>
          </div>

          {/* Reviews list table */}
          {reviews.length === 0 ? (
            <div className="bg-white border border-stone-200/60 rounded-3xl p-10 text-center space-y-3">
              <p className="text-stone-400 text-xs italic">No client story highlights recorded. Click any product to add reviews, or build one above.</p>
            </div>
          ) : (
            <div className="bg-white border border-stone-200/60 rounded-3xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 border-b border-stone-150/80 font-mono">
                      <th className="p-4 uppercase text-[10px] font-bold">Client Initials / Image</th>
                      <th className="p-4 uppercase text-[10px] font-bold">Verified Gifter Name</th>
                      <th className="p-4 uppercase text-[10px] font-bold">Matching product Item</th>
                      <th className="p-4 uppercase text-[10px] font-bold">Rating</th>
                      <th className="p-4 uppercase text-[10px] font-bold">Message Content / Highlight Pitch</th>
                      <th className="p-4 uppercase text-[10px] font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-150/80 font-sans">
                    {reviews.map((rev) => {
                      const matchedProd = products.find(p => p.id === rev.productId);
                      const initials = rev.userName ? rev.userName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'PA';
                      return (
                        <tr key={rev.id} className="hover:bg-stone-50/50 transition">
                          <td className="p-4">
                            {rev.photoUrl ? (
                              <img 
                                src={rev.photoUrl} 
                                alt="" 
                                className="w-10 h-10 object-cover rounded-full border border-stone-150 shadow-2xs" 
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-10 h-10 bg-rose-50 text-rose-600 border border-rose-100 font-bold rounded-full flex items-center justify-center text-xs">
                                {initials}
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-stone-850 flex items-center gap-1.5 font-sans">
                              {rev.userName}
                              {rev.verified && (
                                <span className="bg-green-50 text-green-700 border border-green-150 rounded px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide">
                                  Verified
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] block text-stone-400 mt-0.5 font-mono">
                              On {new Date(rev.createdAt).toLocaleDateString()}
                            </span>
                          </td>
                          <td className="p-4 font-semibold text-stone-700 max-w-[200px] truncate">
                            {matchedProd ? matchedProd.title : <span className="text-stone-400 italic">Universal Catalog</span>}
                          </td>
                          <td className="p-4">
                            <div className="flex space-x-0.5 text-amber-550 font-bold text-[11px] items-center">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-405 mr-0.5" />
                              <span>{rev.rating}.0 / 5.0</span>
                            </div>
                          </td>
                          <td className="p-4 text-stone-500 max-w-[280px] line-clamp-2 leading-relaxed">
                            "{rev.comment}"
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex justify-end items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditReview(rev)}
                                className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg font-bold transition flex items-center gap-1 cursor-pointer"
                                title="Edit review text"
                              >
                                <Edit className="w-3.5 h-3.5" />
                                <span className="text-[10px]">Edit</span>
                              </button>
                              
                              <button
                                type="button"
                                onClick={() => {
                                  if (onDeleteReview && window.confirm('Are you sure you want to remove this Kashmiri client story?')) {
                                    onDeleteReview(rev.id);
                                  }
                                }}
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-650 rounded-lg font-bold border border-rose-100 transition flex items-center gap-1 cursor-pointer"
                                title="Delete Kashmiri client review"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span className="text-[10px]">Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Edit / Add Stories dialog popup form */}
          {showReviewForm && (
            <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
              <div className="bg-white rounded-3xl max-w-lg w-full border border-stone-200 overflow-hidden shadow-2xl animate-scaleUp">
                <form onSubmit={handleReviewSubmit}>
                  <div className="bg-stone-50 px-6 py-4 border-b border-stone-150 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif text-lg font-black text-stone-900">
                        {isEditingReview ? '📝 Custom Edit Client Story' : '✨ Write Kashmiri Client Highlight'}
                      </h4>
                      <p className="text-stone-400 text-[10px] uppercase tracking-wider font-bold mt-0.5">
                        Configure verified reviews with genuine ratings and photo avatars.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="p-1.5 rounded-full hover:bg-stone-250 text-stone-400 hover:text-stone-700 transition cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto text-left">
                    {/* Select corresponding product item */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                        Matching Product Item
                      </label>
                      <select
                        value={revFormProductId}
                        onChange={(e) => setRevFormProductId(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-xs text-stone-800 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500"
                        required
                      >
                        <option value="">-- Choose item --</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.title} (₹{p.price.toLocaleString('en-IN')})</option>
                        ))}
                      </select>
                    </div>

                    {/* Customer Username */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                        Verified Client Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-xs text-stone-800 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500"
                        value={revFormUserName}
                        onChange={(e) => setRevFormUserName(e.target.value)}
                        placeholder="e.g. Mashreen Saba"
                        required
                      />
                    </div>

                    {/* Star Rating Selection */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                        Sentiment Star Rating Selection
                      </label>
                      <div className="flex space-x-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRevFormRating(star)}
                            className="focus:outline-none cursor-pointer"
                          >
                            <Star 
                              className={`w-6 h-6 ${
                                star <= revFormRating 
                                  ? 'fill-amber-400 text-amber-450' 
                                  : 'text-stone-200 hover:text-amber-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Verified purchase switch */}
                    <div className="flex items-center space-x-3 bg-stone-50 p-3 rounded-xl border border-stone-150">
                      <input 
                        type="checkbox"
                        id="verified_story_pill"
                        className="w-4 h-4 text-rose-600 border-stone-300 rounded focus:ring-rose-500 cursor-pointer"
                        checked={revFormVerified}
                        onChange={(e) => setRevFormVerified(e.target.checked)}
                      />
                      <label htmlFor="verified_story_pill" className="text-xs font-bold text-stone-700 cursor-pointer select-none">
                        Mark as "Verified Gifter" client love post
                      </label>
                    </div>

                    {/* Comments / Highlights message */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                        Client Feedback Comments / Highlight Message
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-stone-200 text-xs text-stone-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
                        value={revFormComment}
                        onChange={(e) => setRevFormComment(e.target.value)}
                        placeholder="Write feedback details (e.g. Elegant ornament presentation, luxury box crafted beautifully...)"
                        required
                      />
                    </div>

                    {/* CUSTOM AVATAR / PHOTO SELECTOR */}
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                        Client Story Photo / Avatar image URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          className="flex-1 px-4 py-2.5 rounded-xl border border-stone-200 text-xs text-stone-800 font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
                          value={revFormPhotoUrl}
                          onChange={(e) => setRevFormPhotoUrl(e.target.value)}
                          placeholder="Paste image address (or click preset stock option below)"
                        />
                        <button
                          type="button"
                          onClick={() => setShowStockGalleryForReview(true)}
                          className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold px-3 py-2 rounded-xl transition border border-stone-250 cursor-pointer"
                        >
                          Pick Stock Photo
                        </button>
                      </div>
                      <p className="text-[10px] text-stone-400 mt-1">
                        If left empty, a placeholder avatar with client initials will be used.
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-50 px-6 py-4 border-t border-stone-150 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-4 py-2 border border-stone-200 hover:bg-stone-100/50 rounded-xl text-stone-700 font-sans text-xs font-bold transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-stone-900 hover:bg-stone-850 text-white rounded-xl font-sans text-xs font-bold transition shadow-xs cursor-pointer"
                    >
                      {isEditingReview ? 'Confirm Edits' : 'Publish Story'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Nested Presets Modal for reviews photo picker */}
          {showStockGalleryForReview && (
            <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-55 animate-fadeIn animate-duration-75">
              <div className="bg-white rounded-3xl max-w-xl w-full border border-stone-200 overflow-hidden shadow-2xl animate-scaleUp text-left">
                <div className="bg-stone-50 px-6 py-4 border-b border-stone-150 flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-base font-black text-stone-900">Preset Premium Stock Gallery</h4>
                    <p className="text-stone-400 text-[10px] uppercase tracking-wider font-bold mt-0.5">Select a refined image for customer review highlight</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowStockGalleryForReview(false)}
                    className="p-1.5 rounded-full hover:bg-stone-250 text-stone-400 hover:text-stone-700 transition cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-6 overflow-y-auto max-h-[50vh]">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {STOCK_GALLERY_IMAGES.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setRevFormPhotoUrl(img.url);
                          setShowStockGalleryForReview(false);
                        }}
                        className="group flex flex-col text-left space-y-1 border border-stone-150 p-1.5 rounded-xl hover:border-rose-300 hover:bg-rose-55/20 transition duration-250 cursor-pointer"
                      >
                        <div className="aspect-square w-full rounded-lg overflow-hidden bg-stone-100 relative">
                          <img 
                            src={img.url} 
                            alt={img.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        </div>
                        <span className="text-[9px] font-sans font-bold text-stone-600 line-clamp-1 px-1 mt-0.5">
                          {img.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="bg-stone-50 px-6 py-4 border-t border-stone-150 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowStockGalleryForReview(false)}
                    className="px-4 py-2 border border-stone-200 hover:bg-stone-100/50 rounded-xl text-stone-700 font-sans text-xs font-bold transition cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Cute Stock Gallery Modal popup */}
      {showStockGallery && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-stone-200 overflow-hidden shadow-2xl animate-scaleUp">
            <div className="bg-stone-50 px-6 py-4 border-b border-stone-150 flex items-center justify-between">
              <div>
                <h4 className="font-serif text-lg font-black text-stone-900">Preset Premium Stock Gallery</h4>
                <p className="text-stone-400 text-[10px] uppercase tracking-wider font-bold mt-0.5">Select a refined image for your {showStockGallery}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowStockGallery(null)}
                className="p-1.5 rounded-full hover:bg-stone-250 text-stone-400 hover:text-stone-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {STOCK_GALLERY_IMAGES.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (showStockGallery === 'product') {
                        setProdFormImg(img.url);
                      } else if (showStockGallery === 'category') {
                        setCatFormImage(img.url);
                      }
                      setShowStockGallery(null);
                    }}
                    className="group flex flex-col text-left space-y-1.5 border border-stone-150 p-1.5 rounded-2xl hover:border-rose-300 hover:bg-rose-55/20 active:bg-rose-50/50 transition duration-200"
                  >
                    <div className="aspect-square w-full rounded-xl overflow-hidden bg-stone-100 relative">
                      <img 
                        src={img.url} 
                        alt={img.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <span className="text-[10px] font-sans font-bold text-stone-700 line-clamp-2 px-1 py-0.5">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="bg-stone-50 px-6 py-4 border-t border-stone-150 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowStockGallery(null)}
                className="px-4 py-2 border border-stone-200 hover:bg-stone-100/50 rounded-xl text-stone-700 font-sans text-xs font-bold transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
