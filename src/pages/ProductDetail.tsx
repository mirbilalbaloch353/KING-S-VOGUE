import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Truck, ShieldCheck, RotateCcw, ChevronLeft, ChevronRight, Minus, Plus, ShoppingBag, Heart, Share2 } from 'lucide-react';
import { Product, PRODUCTS } from '../types';
import { useCart } from '../CartContext';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onNavigate }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    // Optional: Show success toast or open cart drawer
  };

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <div className="mb-12 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
          <button onClick={() => onNavigate('home')} className="hover:text-gold">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate('shop')} className="hover:text-gold">Shop</button>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-luxury-grey">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[activeImage]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.stock <= 5 && (
                <div className="absolute top-6 left-6 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest animate-pulse">
                  Only {product.stock} Left in Stock
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="border-b border-luxury-grey pb-8 mb-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-gold uppercase tracking-widest text-xs font-bold">{product.category}</span>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold mt-2 uppercase tracking-wider leading-tight">{product.name}</h1>
                </div>
                <div className="flex gap-4">
                  <button className="p-2 hover:text-gold transition-colors"><Heart size={20} /></button>
                  <button className="p-2 hover:text-gold transition-colors"><Share2 size={20} /></button>
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                  ))}
                  <span className="text-black text-xs font-bold ml-2">{product.rating} ({product.reviewsCount} Reviews)</span>
                </div>
                <div className="w-px h-4 bg-luxury-grey" />
                <span className="text-green-600 text-[10px] font-bold uppercase tracking-widest">In Stock & Ready to Ship</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-black">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">${product.originalPrice}</span>
                )}
              </div>
            </div>

            {/* Selectors */}
            <div className="space-y-8 mb-10">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest">Select Size</span>
                  <button className="text-[10px] uppercase tracking-widest font-bold border-b border-black hover:text-gold hover:border-gold">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 flex items-center justify-center border text-xs font-bold transition-all ${
                        selectedSize === size 
                          ? 'bg-black text-white border-black' 
                          : 'border-luxury-grey hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest block mb-4">Quantity</span>
                <div className="flex items-center w-32 border border-luxury-grey">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-luxury-grey transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="flex-1 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-luxury-grey transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-12">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-5 uppercase text-xs tracking-[0.3em] font-bold hover:bg-gold transition-all flex items-center justify-center gap-3"
              >
                <ShoppingBag size={18} /> Add to Wardrobe
              </button>
              <button className="w-full border border-black py-5 uppercase text-xs tracking-[0.3em] font-bold hover:bg-black hover:text-white transition-all">
                Buy It Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-8 border-y border-luxury-grey">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-gold" />
                <span className="text-[8px] font-bold uppercase tracking-widest">Free Global Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={20} className="text-gold" />
                <span className="text-[8px] font-bold uppercase tracking-widest">Secure Checkout</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={20} className="text-gold" />
                <span className="text-[8px] font-bold uppercase tracking-widest">30-Day Returns</span>
              </div>
            </div>

            {/* Description */}
            <div className="mt-12 space-y-6">
              <h3 className="text-lg font-serif font-bold uppercase tracking-widest border-b border-luxury-grey pb-2">Craftsmanship & Details</h3>
              <p className="text-gray-600 leading-relaxed font-light">
                {product.description}
              </p>
              <ul className="space-y-2 text-sm text-gray-500 list-disc pl-5">
                <li>Premium high-thread count fabric</li>
                <li>Tailored fit for a masculine silhouette</li>
                <li>Signature Kings Vogue gold-plated hardware</li>
                <li>Ethically sourced and handcrafted</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold uppercase tracking-widest">Complete The Look</h2>
            <div className="w-16 h-1 bg-gold mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} onView={() => {}} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white p-4 border-t border-luxury-grey z-40 flex items-center gap-4">
        <div className="flex-1">
          <p className="text-[10px] font-bold uppercase text-gray-400">{product.name}</p>
          <p className="font-bold">${product.price}</p>
        </div>
        <button 
          onClick={handleAddToCart}
          className="bg-black text-white px-8 py-3 uppercase text-[10px] tracking-widest font-bold"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
