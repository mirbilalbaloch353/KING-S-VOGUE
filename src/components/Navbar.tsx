import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, Trash2, Plus, Minus, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';

export const Navbar: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, cartCount, cartTotal, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white py-4 luxury-shadow' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden">
              <Menu className={isScrolled ? 'text-black' : 'text-black'} />
            </button>
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
              <button onClick={() => onNavigate('home')} className="hover:text-gold transition-colors">Home</button>
              <button onClick={() => onNavigate('shop')} className="hover:text-gold transition-colors">Shop</button>
              <button onClick={() => onNavigate('about')} className="hover:text-gold transition-colors">Our Story</button>
            </div>
          </div>

          <button 
            onClick={() => onNavigate('home')}
            className="text-2xl font-serif font-bold tracking-[0.2em] uppercase"
          >
            Kings <span className="text-gold">Vogue</span>
          </button>

          <div className="flex items-center gap-6">
            <button className="hidden md:block hover:text-gold transition-colors">
              <Search size={20} />
            </button>
            <button className="hidden md:block hover:text-gold transition-colors">
              <User size={20} />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative hover:text-gold transition-colors"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-white z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-xl font-serif font-bold tracking-widest">KINGS VOGUE</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X /></button>
            </div>
            <div className="flex flex-col gap-8 text-2xl font-serif italic">
              <button onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }} className="text-left">Home</button>
              <button onClick={() => { onNavigate('shop'); setIsMobileMenuOpen(false); }} className="text-left">Shop Collections</button>
              <button onClick={() => { onNavigate('about'); setIsMobileMenuOpen(false); }} className="text-left">Our Legacy</button>
              <button onClick={() => { onNavigate('contact'); setIsMobileMenuOpen(false); }} className="text-left">Contact</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] flex flex-col"
            >
              <div className="p-6 border-bottom border-luxury-grey flex justify-between items-center">
                <h2 className="text-xl font-serif font-bold uppercase tracking-widest">Your Wardrobe</h2>
                <button onClick={() => setIsCartOpen(false)}><X /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <ShoppingBag size={48} className="text-luxury-grey mb-4" />
                    <p className="text-lg font-serif italic mb-6">Your wardrobe is empty, King.</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); onNavigate('shop'); }}
                      className="bg-black text-white px-8 py-3 uppercase text-xs tracking-widest hover:bg-gold transition-colors"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                        <img src={item.images[0]} alt={item.name} className="w-24 h-32 object-cover" />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-serif font-bold text-sm uppercase">{item.name}</h3>
                            <p className="text-xs text-gray-500 mt-1">Size: {item.selectedSize}</p>
                            <p className="text-gold font-bold mt-1">${item.price}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-luxury-grey">
                              <button 
                                onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                                className="p-1 hover:bg-luxury-grey"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="px-3 text-xs">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                                className="p-1 hover:bg-luxury-grey"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id, item.selectedSize)}
                              className="text-gray-400 hover:text-red-500"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-luxury-grey space-y-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span>${cartTotal}</span>
                  </div>
                  <button 
                    onClick={() => { setIsCartOpen(false); onNavigate('checkout'); }}
                    className="w-full bg-black text-white py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-gold transition-all flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
