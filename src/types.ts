export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: number;
  category: string;
  isInstagramTrending?: boolean;
  features: string[];
  salePercentage: number;
  options: {
    name: string; // e.g., "Metal Color", "Engraving"
    type: 'select' | 'text';
    values?: string[];
    placeholder?: string;
  }[];
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: {
    product: Product;
    quantity: number;
    selectedOptions: Record<string, string>;
  }[];
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponCodeUsed?: string;
  status: 'Pending' | 'Processed' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  trackingNumber?: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userEmail?: string;
  rating: number;
  comment: string;
  createdAt: string;
  avatar?: string;
  verified: boolean;
  photoUrl?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchase?: number;
  isActive: boolean;
}

export interface Category {
  id: string;
  title: string;
  desc: string;
  image: string;
}

