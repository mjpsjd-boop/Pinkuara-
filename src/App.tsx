import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Storefront from './components/Storefront';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import AdminPanel from './components/AdminPanel';
import BottomNavbar from './components/BottomNavbar';
import SearchModal from './components/SearchModal';
import WishlistModal from './components/WishlistModal';
import AccountModal from './components/AccountModal';
import ReviewsTab from './components/ReviewsTab';
import { Product, Order, Review, Coupon, Category } from './types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_REVIEWS, 
  INITIAL_COUPONS,
  INITIAL_CATEGORIES
} from './data/initialData';
import { Info, Sparkles, Check, CheckCircle2, ShoppingCart } from 'lucide-react';

export default function App() {
  // 1. Core State Containers
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [limitedOfferText, setLimitedOfferText] = useState<string>("KASHMIR'S MOST AFFORDABLE ACC SHOP • اَلْحَمْدُ لِلَّه 🌸 • NO RETURN / EXCHANGE");
  const [midnightSaleText, setMidnightSaleText] = useState<string>("Pinkaura Special Sale : -50% OFF");

  // 2. Client UX Navigation State
  const [activeTab, setActiveTab] = useState<'shop' | 'track' | 'admin' | 'reviews'>('shop');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<{ product: Product; quantity: number; selectedOptions: Record<string, string> }[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // 3. UI Slide/Overlay Flags
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // 4. Custom Elegant Toast Notification state
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'info'>('success');

  // Load state from localStorage on startup
  useEffect(() => {
    // Products
    const storedProds = localStorage.getItem('rr_products');
    if (storedProds) {
      setProducts(JSON.parse(storedProds));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('rr_products', JSON.stringify(INITIAL_PRODUCTS));
    }

    // Categories
    const storedCats = localStorage.getItem('rr_categories');
    if (storedCats) {
      setCategories(JSON.parse(storedCats));
    } else {
      setCategories(INITIAL_CATEGORIES);
      localStorage.setItem('rr_categories', JSON.stringify(INITIAL_CATEGORIES));
    }

    // Orders
    const storedOrders = localStorage.getItem('rr_orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      setOrders([]);
    }

    // Reviews
    const storedReviews = localStorage.getItem('rr_reviews');
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('rr_reviews', JSON.stringify(INITIAL_REVIEWS));
    }

    // Coupons
    const storedCoupons = localStorage.getItem('rr_coupons');
    if (storedCoupons) {
      setCoupons(JSON.parse(storedCoupons));
    } else {
      setCoupons(INITIAL_COUPONS);
      localStorage.setItem('rr_coupons', JSON.stringify(INITIAL_COUPONS));
    }

    // Wishlist
    const storedWishlist = localStorage.getItem('rr_wishlist');
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    } else {
      setWishlist([]);
    }

    // Editable Banners & Promo Settings
    const storedOffer = localStorage.getItem('rr_limited_offer');
    if (storedOffer) {
      setLimitedOfferText(storedOffer);
    }
    const storedMidnight = localStorage.getItem('rr_midnight_sale');
    if (storedMidnight) {
      setMidnightSaleText(storedMidnight);
    }
  }, []);

  const triggerToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  // 5. Product Handlers (Synced to localStorage)
  const handleAddProduct = (newProd: Product) => {
    const updated = [newProd, ...products];
    setProducts(updated);
    localStorage.setItem('rr_products', JSON.stringify(updated));
    triggerToast(`✓ "${newProd.title}" successfully added to inventory!`);
  };

  const handleUpdateProduct = (updatedProd: Product) => {
    const updated = products.map(p => p.id === updatedProd.id ? updatedProd : p);
    setProducts(updated);
    localStorage.setItem('rr_products', JSON.stringify(updated));
    triggerToast(`✓ "${updatedProd.title}" customized changes published!`);
  };

  const handleDeleteProduct = (productId: string) => {
    const updated = products.filter(p => p.id !== productId);
    setProducts(updated);
    localStorage.setItem('rr_products', JSON.stringify(updated));
    triggerToast(`Product removed from inventory.`, 'info');
  };

  // 5b. Category Handlers (Synced to localStorage)
  const handleAddCategory = (newCat: Category) => {
    const updated = [...categories, newCat];
    setCategories(updated);
    localStorage.setItem('rr_categories', JSON.stringify(updated));
    triggerToast(`✓ Category "${newCat.title}" successfully added!`);
  };

  const handleUpdateCategory = (updatedCat: Category) => {
    const updated = categories.map(c => c.id === updatedCat.id ? updatedCat : c);
    setCategories(updated);
    localStorage.setItem('rr_categories', JSON.stringify(updated));
    triggerToast(`✓ Category "${updatedCat.title}" updated!`);
  };

  const handleDeleteCategory = (catId: string) => {
    const updated = categories.filter(c => c.id !== catId);
    setCategories(updated);
    localStorage.setItem('rr_categories', JSON.stringify(updated));
    triggerToast(`Category deleted successfully.`, 'info');
  };

  // 6. Order Placement & State Handlers
  const handlePlaceOrder = (newOrder: Order) => {
    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem('rr_orders', JSON.stringify(updated));
    
    // Clear shopping cart & applied promo codes
    setCartItems([]);
    setAppliedCoupon(null);
    triggerToast(`🎉 Order ${newOrder.id} successfully initiated!`);
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    setOrders(updated);
    localStorage.setItem('rr_orders', JSON.stringify(updated));
    triggerToast(`Order status updated to ${status}.`, 'info');
  };

  // 7. Coupon Management
  const handleAddCoupon = (newCoupon: Coupon) => {
    const updated = [newCoupon, ...coupons];
    setCoupons(updated);
    localStorage.setItem('rr_coupons', JSON.stringify(updated));
    triggerToast(`🏷️ Code "${newCoupon.code}" configured & running!`);
  };

  const handleToggleCouponActive = (code: string) => {
    const updated = coupons.map(c => c.code === code ? { ...c, isActive: !c.isActive } : c);
    setCoupons(updated);
    localStorage.setItem('rr_coupons', JSON.stringify(updated));
    triggerToast(`Promo code status changed.`);
  };

  const handleDeleteCoupon = (code: string) => {
    const updated = coupons.filter(c => c.code !== code);
    setCoupons(updated);
    localStorage.setItem('rr_coupons', JSON.stringify(updated));
    triggerToast(`Promo code removed.`);
  };

  // 8. Reviews Addition
  const handleAddReview = (newReview: Review) => {
    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem('rr_reviews', JSON.stringify(updatedReviews));

    // Also update product's rating and review count dynamically so it updates live across the site
    const productReviews = updatedReviews.filter(r => r.productId === newReview.productId);
    const avgRating = productReviews.length > 0 
      ? Number((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1))
      : 5;
    
    const updatedProducts = products.map(p => {
      if (p.id === newReview.productId) {
        return {
          ...p,
          rating: avgRating,
          reviewCount: productReviews.length
        };
      }
      return p;
    });
    setProducts(updatedProducts);
    localStorage.setItem('rr_products', JSON.stringify(updatedProducts));

    triggerToast(`✨ Review published successfully!`);
  };

  const handleUpdateReview = (updatedReview: Review) => {
    const updatedReviews = reviews.map(r => r.id === updatedReview.id ? updatedReview : r);
    setReviews(updatedReviews);
    localStorage.setItem('rr_reviews', JSON.stringify(updatedReviews));

    const productReviews = updatedReviews.filter(r => r.productId === updatedReview.productId);
    const avgRating = productReviews.length > 0 
      ? Number((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1))
      : 5;
    
    const updatedProducts = products.map(p => {
      if (p.id === updatedReview.productId) {
        return {
          ...p,
          rating: avgRating,
          reviewCount: productReviews.length
        };
      }
      return p;
    });
    setProducts(updatedProducts);
    localStorage.setItem('rr_products', JSON.stringify(updatedProducts));

    triggerToast(`✨ Review edited successfully!`);
  };

  const handleDeleteReview = (reviewId: string) => {
    const reviewToDelete = reviews.find(r => r.id === reviewId);
    if (!reviewToDelete) return;

    const updatedReviews = reviews.filter(r => r.id !== reviewId);
    setReviews(updatedReviews);
    localStorage.setItem('rr_reviews', JSON.stringify(updatedReviews));

    const productReviews = updatedReviews.filter(r => r.productId === reviewToDelete.productId);
    const avgRating = productReviews.length > 0 
      ? Number((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1))
      : 5;
    
    const updatedProducts = products.map(p => {
      if (p.id === reviewToDelete.productId) {
        return {
          ...p,
          rating: avgRating,
          reviewCount: productReviews.length
        };
      }
      return p;
    });
    setProducts(updatedProducts);
    localStorage.setItem('rr_products', JSON.stringify(updatedProducts));

    triggerToast(`🗑️ Review removed successfully.`);
  };

  // 10. Wishlist Management Handlers
  const handleToggleWishlist = (product: Product, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    const isAlreadySaved = wishlist.some(w => w.id === product.id);
    let updated: Product[];
    if (isAlreadySaved) {
      updated = wishlist.filter(w => w.id !== product.id);
      triggerToast(`Removed "${product.title.split(' ')[0]}" from wishlist.`, 'info');
    } else {
      updated = [...wishlist, product];
      triggerToast(`❤️ Saved "${product.title.split(' ')[0]}" to your wishlist!`);
    }
    setWishlist(updated);
    localStorage.setItem('rr_wishlist', JSON.stringify(updated));
  };

  const handleRemoveFromWishlist = (product: Product) => {
    const updated = wishlist.filter(w => w.id !== product.id);
    setWishlist(updated);
    localStorage.setItem('rr_wishlist', JSON.stringify(updated));
    triggerToast(`Removed from wishlist.`, 'info');
  };

  // 9. Shopping Cart Management
  const handleAddToCart = (product: Product, selectedOptions: Record<string, string>) => {
    setCartItems(prev => {
      // Check if duplicate product + exact option pairing exists
      const duplicateIdx = prev.findIndex(item => 
        item.product.id === product.id && 
        JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
      );

      if (duplicateIdx > -1) {
        const copy = [...prev];
        copy[duplicateIdx].quantity += 1;
        return copy;
      } else {
        return [...prev, { product, quantity: 1, selectedOptions }];
      }
    });

    triggerToast(`✓ Saved to your romantic gift bag!`);
  };

  const handleUpdateCartQuantity = (idx: number, newQty: number) => {
    setCartItems(prev => {
      const copy = [...prev];
      copy[idx].quantity = Math.max(1, newQty);
      return copy;
    });
  };

  const handleRemoveCartItem = (idx: number) => {
    const item = cartItems[idx];
    setCartItems(prev => prev.filter((_, i) => i !== idx));
    triggerToast(`Removed "${item.product.title.split(' ')[0]}" from basket.`, 'info');
  };

  const handleApplyCoupon = (code: string) => {
    const found = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);
    if (found) {
      setAppliedCoupon(found);
      triggerToast(`🏷️ Coupon code applied! Discount is active.`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] selection:bg-rose-100 selection:text-rose-900 overflow-x-hidden">
      
      {/* Upper global warning alert ticker */}
      <div className="bg-stone-900 text-white text-[11px] py-2 px-4 font-semibold text-center tracking-widest uppercase flex items-center justify-center space-x-2 border-b border-stone-850">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
        <span className="line-clamp-1">{limitedOfferText}</span>
      </div>

      {/* Header component */}
      <Header
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        adminAuthenticated={adminAuthenticated}
        setAdminAuthenticated={setAdminAuthenticated}
      />

      {/* Primary view content Router */}
      <main className="flex-1 pb-20">
        {activeTab === 'shop' && (
          <Storefront
            products={products}
            categories={categories}
            reviews={reviews}
            onSelectProduct={setSelectedProduct}
            onAddToCart={handleAddToCart}
            onAddReview={handleAddReview}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            midnightSaleText={midnightSaleText}
          />
        )}

        {activeTab === 'reviews' && (
          <ReviewsTab
            products={products}
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        )}

        {activeTab === 'track' && (
          <OrderTracker ordersList={orders} />
        )}

        {activeTab === 'admin' && (
          <AdminPanel
            products={products}
            categories={categories}
            orders={orders}
            reviews={reviews}
            coupons={coupons}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeleteProduct={handleDeleteProduct}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onAddCategory={handleAddCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory}
            onAddCoupon={handleAddCoupon}
            onToggleCouponActive={handleToggleCouponActive}
            onDeleteCoupon={handleDeleteCoupon}
            onUpdateReview={handleUpdateReview}
            onDeleteReview={handleDeleteReview}
            onAddReview={handleAddReview}
            limitedOfferText={limitedOfferText}
            onUpdateLimitedOffer={(text) => {
              setLimitedOfferText(text);
              localStorage.setItem('rr_limited_offer', text);
            }}
            midnightSaleText={midnightSaleText}
            onUpdateMidnightSale={(text) => {
              setMidnightSaleText(text);
              localStorage.setItem('rr_midnight_sale', text);
            }}
            onLogout={() => {
              setAdminAuthenticated(false);
              setActiveTab('shop');
              setToastMessage('Admin dashboard locked successfully.');
            }}
          />
        )}
      </main>

      {/* Cart side-drawer popup */}
      {isCartOpen && (
        <CartDrawer
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          activeCoupons={coupons}
          onApplyCoupon={handleApplyCoupon}
          appliedCoupon={appliedCoupon}
          onTriggerCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      {/* Product Detail Customizer popup */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          reviews={reviews}
          onAddReview={handleAddReview}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Checkout single-page popup overlay */}
      {isCheckoutOpen && (
        <CheckoutModal
          onClose={() => setIsCheckoutOpen(false)}
          cartItems={cartItems}
          appliedCoupon={appliedCoupon}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {/* Search Filter Overlays */}
      {isSearchOpen && (
        <SearchModal
          products={products}
          onClose={() => setIsSearchOpen(false)}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Wishlist Collection Overlays */}
      {isWishlistOpen && (
        <WishlistModal
          wishlist={wishlist}
          onClose={() => setIsWishlistOpen(false)}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Account Registry Profiles Overlays */}
      {isAccountOpen && (
        <AccountModal
          orders={orders}
          onClose={() => setIsAccountOpen(false)}
          adminAuthenticated={adminAuthenticated}
          onOpenAdminAuth={() => {
            setActiveTab('admin');
          }}
          onNavigateToTab={(tab) => {
            setActiveTab(tab);
            setIsAccountOpen(false);
          }}
        />
      )}

      {/* Bottom Sticky Mobile Navigation Bar, strictly styled like the screenshot */}
      <BottomNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Elegant Custom Bottom Alert Notification Toast toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 bg-stone-900/95 backdrop-blur-md border border-rose-350 text-white py-3.5 px-5 rounded-2xl shadow-2xl animate-slideUp text-xs font-bold leading-normal">
          {toastType === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-rose-450" />
          ) : (
            <Info className="w-4 h-4 text-sky-400" />
          )}
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
