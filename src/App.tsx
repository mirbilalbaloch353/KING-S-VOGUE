/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CartProvider } from './CartContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Checkout } from './pages/Checkout';
import { Product } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, selectedProduct]);

  const handleProductView = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} onProductView={handleProductView} />;
      case 'shop':
        return <Shop onProductView={handleProductView} />;
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onBack={() => setCurrentPage('shop')} 
            onNavigate={setCurrentPage}
          />
        ) : <Shop onProductView={handleProductView} />;
      case 'about':
        return <About onNavigate={setCurrentPage} />;
      case 'contact':
        return <Contact />;
      case 'checkout':
        return <Checkout onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} onProductView={handleProductView} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Navbar onNavigate={(page) => {
          setCurrentPage(page);
          setSelectedProduct(null);
        }} />
        
        <main>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage + (selectedProduct?.id || '')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </CartProvider>
  );
}
