import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, ChevronDown, Grid, List, Search } from 'lucide-react';
import { PRODUCTS, Product } from '../types';
import { ProductCard } from '../components/ProductCard';

export const Shop: React.FC<{ onProductView: (p: Product) => void }> = ({ onProductView }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Streetwear', 'Formal', 'Casual', 'New Arrivals'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold mb-4 uppercase tracking-widest">The Collections</h1>
          <p className="text-gray-500 font-light tracking-widest uppercase text-xs">Curated Excellence for the Modern King</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-12 pb-8 border-b border-luxury-grey">
          <div className="flex flex-wrap justify-center gap-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-[0.2em] font-bold transition-all relative pb-2 ${
                  activeCategory === cat ? 'text-gold' : 'text-gray-400 hover:text-black'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="activeCat" className="absolute bottom-0 left-0 w-full h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="SEARCH..." 
                className="w-full bg-luxury-grey pl-12 pr-4 py-3 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest cursor-pointer hover:text-gold transition-colors">
              <span>Sort By: {sortBy}</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-8 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
          <span>Showing {filteredProducts.length} Results</span>
          <div className="flex gap-4">
            <Grid size={16} className="text-black cursor-pointer" />
            <List size={16} className="text-gray-300 cursor-pointer" />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onView={onProductView} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <p className="text-2xl font-serif italic text-gray-400">No treasures found matching your search, King.</p>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-8 text-xs uppercase tracking-widest font-bold border-b border-black pb-1 hover:text-gold hover:border-gold"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
