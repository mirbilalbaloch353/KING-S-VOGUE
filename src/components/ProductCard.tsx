import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onView }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-luxury-grey">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {product.originalPrice && (
          <div className="absolute top-4 left-4 bg-gold text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
            Sale
          </div>
        )}
        
        {product.isBestSeller && (
          <div className="absolute top-4 right-4 bg-black text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest">
            Best Seller
          </div>
        )}

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button 
            onClick={() => onView(product)}
            className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
          >
            <Eye size={20} />
          </button>
          <button 
            onClick={() => addToCart(product, product.sizes[0], 1)}
            className="bg-white text-black p-3 rounded-full hover:bg-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-75"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-serif font-bold uppercase tracking-wider group-hover:text-gold transition-colors cursor-pointer" onClick={() => onView(product)}>
            {product.name}
          </h3>
          <div className="flex items-center gap-1 text-[10px] text-gold">
            <Star size={10} fill="currentColor" />
            <span>{product.rating}</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 italic">{product.category}</p>
        <div className="flex items-center gap-3 mt-2">
          <span className="font-bold text-lg">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
