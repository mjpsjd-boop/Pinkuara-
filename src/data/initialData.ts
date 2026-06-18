import { Product, Review, Coupon, Category } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-coach-watches',
    title: 'Elegant Royal Gold Link Watch Duo (by Mashreen)',
    description: 'Beautiful vintage-inspired luxury link watches featuring a heavy gold-plated premium casing. Crafted with stunning precision details, paired with elegant roman numeral dials. Choose between the deep emerald green or classic royal crimson dial to complete your traditional Kashmiri outfit.',
    price: 2499,
    originalPrice: 4999,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600', // Gold elegant watch
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewCount: 438,
    inStock: 82,
    category: 'necklaces', // maps to watches/accessories category
    isInstagramTrending: true,
    features: [
      'High-grade premium gold link metal bracelet',
      'Choose from Emerald Imperial Green or Crimson-Ruby Royal Dials',
      'Water resistant, durable luxury analog movement',
      'Hand-selected by Mashreen for elegance & durability',
      'Authentic Pinkaura custom micro-engraving at backing'
    ],
    salePercentage: 50,
    options: [
      {
        name: 'Dial Color Preference',
        type: 'select',
        values: ['Emerald Imperial Green Dial', 'Crimson-Ruby Dial', 'Midnight Double Set']
      },
      {
        name: 'Gift Notes Wrapping',
        type: 'text',
        placeholder: 'Enter a custom gift note if gifting... - Optional'
      }
    ]
  },
  {
    id: 'prod-alif-laam-meem-potli',
    title: 'Alif Laam Meem Traditional Velvet Potli Handbag',
    description: 'Where tradition meets sheer elegance. Pinkaura’s exclusive maroon velvet potli handbag crafted with magnificent traditional golden thread border embroideries, double premium drawstrings, and gorgeous heavy tassels designed by local Kashmiri artisans.',
    price: 1999,
    originalPrice: 3999,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600', // Traditional pouch/gift accessories
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.8,
    reviewCount: 196,
    inStock: 50,
    category: 'jewelry-box', // maps to premium accessories
    features: [
      'Premium heavy velvet in royal maroon',
      'Exquisite, traditional Kashmiri golden tilla styled embroideries',
      'Durable gold-beaded looping handle & grab cords',
      'Hand-crafted details and exclusive "Alif Laam Meem" themed border lining',
      'Perfect styling for weddings, cultural festivals, and elegant social evenings'
    ],
    salePercentage: 50,
    options: [
      {
        name: 'Embroidery Style',
        type: 'select',
        values: ['Classic Royal Gold Tilla', 'Dull Antique Bronze Tilla']
      }
    ]
  },
  {
    id: 'prod-zircon-rings-stack',
    title: 'Royal Zircon Wave Stack Rings (Adjustable Set)',
    description: "Kashmir's premium stacked wave zircon rings by Pinkaura. Adorned with premium sparkling CZ diamonds and thick high-luster gold plating. Features a fully-adjustable premium open backing that accommodates any ring size perfectly, giving a beautiful heavy premium stacked aesthetic.",
    price: 1499,
    originalPrice: 2999,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600', // Sparkling golden rings
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.7,
    reviewCount: 310,
    inStock: 145,
    category: 'rings',
    isInstagramTrending: true,
    features: [
      'Includes set of 3 stacked gold wave bands & diamond center rings',
      'Completely adjustable open backend sizing fits all comfortably',
      'Heavy gold-plated core with high protection anti-tarnish layer',
      'Grade AAA+ Cubic Zirconia diamonds for intense light dispersion'
    ],
    salePercentage: 50,
    options: [
      {
        name: 'Gold Polish Tone',
        type: 'select',
        values: ['24K High-Shine Yellow Gold', '18K Elegant Champagne Gold']
      }
    ]
  },
  {
    id: 'prod-traditional-kundan-set',
    title: 'Kundan Choker & Premium Matching Earring Set',
    description: 'Celebrate Kashmir’s beautiful cultural ornaments with Pinkaura’s finest Kundan Choker necklace. Meticulously lined with pearls, custom golden flower glass gems, and adjustable gold-wrapped thread loops suitable for all heights.',
    price: 2999,
    originalPrice: 5999,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600', // Kundan traditional look
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewCount: 224,
    inStock: 35,
    category: 'necklaces',
    features: [
      'Premium classic Kundan glass stonework in gold cavities',
      'Lustrous faux white pearls drop elements',
      'Adjustable thread dori back strap for comfort adjustment',
      'Lead-free, nickel-free hypoallergenic skin-safe alloy base'
    ],
    salePercentage: 50,
    options: [
      {
        name: 'Pearl Accent Color',
        type: 'select',
        values: ['Traditional Alabaster White', 'Royal Mint Green', 'Elegance Ruby Red']
      }
    ]
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-coach-watches',
    userName: 'Zaira K.',
    rating: 5,
    comment: 'Alhamdulillah, I ordered the green dial gold watch set! It is incredibly beautiful and looks so premium. Kashmir’s most affordable shop indeed! Very fast shipping to Srinagar, would highly recommend Pinkaura to everyone.',
    createdAt: '2026-06-12T14:24:00.000Z',
    verified: true,
    photoUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'rev-2',
    productId: 'prod-alif-laam-meem-potli',
    userName: 'Mehwish S.',
    rating: 5,
    comment: 'The traditional velvet potli is of outstanding quality and has amazing tilla work. Perfect companion for Kashmiri weddings. Mashreen selected some truly fine pieces.',
    createdAt: '2026-06-15T09:12:00.000Z',
    verified: true
  },
  {
    id: 'rev-3',
    productId: 'prod-zircon-rings-stack',
    userName: 'Afiya B.',
    rating: 5,
    comment: 'Absolutely stunning wave rings. I was worried they would be too tight but they are adjustable. The sparkle is brilliant in real daylight! Pinkaura is my favorite jewellery shop.',
    createdAt: '2026-06-16T18:45:00.000Z',
    verified: true,
    photoUrl: 'https://images.unsplash.com/photo-1543294001-f7cbfe92237e?auto=format&fit=crop&q=80&w=400'
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'LOVE50',
    discountType: 'percentage',
    discountValue: 50,
    isActive: true
  },
  {
    code: 'WELCOME200',
    discountType: 'fixed',
    discountValue: 200,
    isActive: true,
    minPurchase: 1500
  },
  {
    code: 'KASHMIR',
    discountType: 'percentage',
    discountValue: 25,
    isActive: true
  }
];

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'jewelry-box', title: 'Velvet Potlis', desc: 'Traditional Tilla Pouch', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=300' },
  { id: 'necklaces', title: 'Kundan Sets', desc: 'Bridal & Choker', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=300' },
  { id: 'rings', title: 'Sparkling Rings', desc: 'CZ Triple Stack', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300' },
  { id: 'bracelets', title: 'Royal Watches', desc: 'Lux Link Watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=300' }
];

