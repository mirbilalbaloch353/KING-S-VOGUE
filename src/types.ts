import { Type } from "@google/genai";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Streetwear' | 'Formal' | 'Casual' | 'New Arrivals';
  images: string[];
  description: string;
  sizes: string[];
  rating: number;
  reviewsCount: number;
  stock: number;
  isBestSeller?: boolean;
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Onyx Velvet Blazer',
    price: 249,
    originalPrice: 350,
    category: 'Formal',
    images: [
      'https://images.unsplash.com/photo-1594932224828-b4b057b7d6ee?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Exquisitely crafted from premium Italian velvet, the Royal Onyx Blazer is the epitome of modern sophistication. Featuring a slim-fit silhouette and silk-satin lapels.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviewsCount: 124,
    stock: 5,
    isBestSeller: true
  },
  {
    id: '2',
    name: 'Vanguard Street Tech Hoodie',
    price: 89,
    category: 'Streetwear',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Engineered for the urban explorer. The Vanguard Tech Hoodie combines high-performance fabric with a bold, oversized aesthetic.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    rating: 4.8,
    reviewsCount: 89,
    stock: 12,
    isBestSeller: true
  },
  {
    id: '3',
    name: 'Monarch Gold-Trim Polo',
    price: 65,
    originalPrice: 85,
    category: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A casual essential elevated. Crafted from 100% Pima cotton with subtle gold embroidery on the chest and sleeves.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviewsCount: 215,
    stock: 8
  },
  {
    id: '4',
    name: 'Imperial Leather Biker Jacket',
    price: 399,
    category: 'Streetwear',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Hand-burnished full-grain leather that ages beautifully. The Imperial Biker Jacket is a statement of raw confidence and timeless style.',
    sizes: ['M', 'L', 'XL'],
    rating: 5.0,
    reviewsCount: 45,
    stock: 3,
    isBestSeller: true
  },
  {
    id: '5',
    name: 'Sovereign Silk Dress Shirt',
    price: 120,
    category: 'Formal',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Pure mulberry silk with a subtle sheen. Designed for those who demand excellence in every detail of their attire.',
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.9,
    reviewsCount: 78,
    stock: 15
  },
  {
    id: '6',
    name: 'Legacy Chino Trousers',
    price: 75,
    category: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1624371414361-e67094c2494a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Perfectly tailored with a hint of stretch. The Legacy Chinos offer unparalleled comfort from the boardroom to the lounge.',
    sizes: ['30', '32', '34', '36'],
    rating: 4.6,
    reviewsCount: 156,
    stock: 20
  }
];
