import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Users, Star, Instagram, Facebook, Twitter } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../types';
import { ProductCard } from '../components/ProductCard';

export const Home: React.FC<{ onNavigate: (page: string) => void, onProductView: (p: Product) => void }> = ({ onNavigate, onProductView }) => {
  const [email, setEmail] = useState('');

  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Model" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl text-white"
          >
            <span className="text-gold uppercase tracking-[0.4em] text-sm font-bold mb-4 block">Spring Summer 2026</span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-6">
              Rule Your Style <br />
              <span className="italic font-normal text-gold">With Kings Vogue</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-light tracking-wide max-w-lg">
              Crafted for modern kings who demand excellence. Discover the fusion of luxury streetwear and elite formal attire.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate('shop')}
                className="bg-gold text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
              >
                Shop Collection <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => onNavigate('about')}
                className="border border-white text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all duration-300"
              >
                Our Legacy
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
          <div className="w-px h-12 bg-white/30 mx-auto" />
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-luxury-black text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, title: "Premium Quality", desc: "Italian Fabrics" },
            { icon: Truck, title: "Fast Delivery", desc: "Global Shipping" },
            { icon: RotateCcw, title: "Easy Returns", desc: "30-Day Policy" },
            { icon: Users, title: "10,000+ Kings", desc: "Trusted Globally" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3">
              <item.icon className="text-gold" size={32} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest">{item.title}</h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-gold uppercase tracking-widest text-xs font-bold">Curated Styles</span>
              <h2 className="text-4xl font-serif font-bold mt-2">Featured Collections</h2>
            </div>
            <button onClick={() => onNavigate('shop')} className="text-xs uppercase tracking-widest font-bold border-b border-black pb-1 hover:text-gold hover:border-gold transition-all">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Casual Wear', img: 'https://images.unsplash.com/photo-1516257984877-a03aae3acbc8?auto=format&fit=crop&q=80&w=800' },
              { name: 'Formal Wear', img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800' },
              { name: 'Streetwear', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800' },
              { name: 'New Arrivals', img: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&q=80&w=800' }
            ].map((cat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="relative h-[500px] overflow-hidden group cursor-pointer"
                onClick={() => onNavigate('shop')}
              >
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="text-2xl font-serif italic mb-4">{cat.name}</h3>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold border border-white px-4 py-2 group-hover:bg-white group-hover:text-black transition-all">Explore</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-luxury-grey">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-widest text-xs font-bold">The Elite Choice</span>
            <h2 className="text-4xl font-serif font-bold mt-2">Best Sellers</h2>
            <div className="w-20 h-1 bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} onView={onProductView} />
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Banner */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1920" 
          alt="Lifestyle" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-6">
          <h2 className="text-4xl md:text-6xl font-serif italic mb-6">"Style is a way to say who you are <br /> without having to speak."</h2>
          <p className="text-gold uppercase tracking-[0.5em] text-sm font-bold">— The King's Philosophy</p>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold">Voices of the Modern King</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Ahmed Khan", text: "The quality of the velvet blazer is unmatched. I've worn luxury brands before, but Kings Vogue has a unique soul to it.", rating: 5 },
              { name: "Zain Malik", text: "Fast delivery to Lahore and the fit was perfect. The tech hoodie is my new daily driver. Highly recommended!", rating: 5 },
              { name: "Hamza Ali", text: "Finally a brand that understands modern masculine aesthetics. Minimal yet bold. The gold trim details are exquisite.", rating: 5 }
            ].map((review, i) => (
              <div key={i} className="bg-luxury-grey p-10 relative">
                <div className="flex gap-1 text-gold mb-6">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-8 leading-relaxed">"{review.text}"</p>
                <h4 className="font-bold uppercase tracking-widest text-sm">— {review.name}</h4>
                <div className="absolute -top-4 -left-4 text-6xl text-gold/20 font-serif">"</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-16 bg-gold text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-2 uppercase tracking-widest">Limited Time: The Royal Welcome</h2>
            <p className="text-white/80 tracking-wide">Get an exclusive 20% discount on your first formal wear purchase.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <span className="text-4xl font-bold">05</span>
              <p className="text-[10px] uppercase font-bold">Days</p>
            </div>
            <div className="text-center">
              <span className="text-4xl font-bold">12</span>
              <p className="text-[10px] uppercase font-bold">Hours</p>
            </div>
            <button 
              onClick={() => onNavigate('shop')}
              className="bg-black text-white px-8 py-4 uppercase text-xs tracking-widest font-bold hover:bg-white hover:text-black transition-all"
            >
              Claim Offer
            </button>
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-24 bg-luxury-black text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">Join the Inner Circle</h2>
          <p className="text-gray-400 mb-10 tracking-wide">Subscribe to receive early access to new drops, exclusive offers, and style inspiration for the modern king.</p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 bg-transparent border border-white/20 px-6 py-4 text-sm focus:border-gold outline-none transition-all uppercase tracking-widest"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="bg-white text-black px-10 py-4 uppercase text-xs tracking-widest font-bold hover:bg-gold hover:text-white transition-all">Subscribe</button>
          </form>
          <p className="text-[10px] text-gray-500 mt-6 uppercase tracking-widest">By subscribing, you agree to our Privacy Policy</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-20 border-t border-luxury-grey">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold tracking-widest uppercase">Kings <span className="text-gold">Vogue</span></h3>
            <p className="text-sm text-gray-500 leading-relaxed">Crafting confidence for the modern man. We blend traditional craftsmanship with contemporary aesthetics to create a legacy of style.</p>
            <div className="flex gap-4">
              <Instagram size={20} className="hover:text-gold cursor-pointer" />
              <Facebook size={20} className="hover:text-gold cursor-pointer" />
              <Twitter size={20} className="hover:text-gold cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-gold cursor-pointer">All Collections</li>
              <li className="hover:text-gold cursor-pointer">Formal Wear</li>
              <li className="hover:text-gold cursor-pointer">Streetwear</li>
              <li className="hover:text-gold cursor-pointer">Casual Wear</li>
              <li className="hover:text-gold cursor-pointer">Accessories</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="hover:text-gold cursor-pointer">Track Order</li>
              <li className="hover:text-gold cursor-pointer">Shipping Policy</li>
              <li className="hover:text-gold cursor-pointer">Returns & Exchanges</li>
              <li className="hover:text-gold cursor-pointer">Size Guide</li>
              <li className="hover:text-gold cursor-pointer">FAQs</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>123 Luxury Lane, Fashion District</li>
              <li>Lahore, Pakistan</li>
              <li>support@kingsvogue.com</li>
              <li>+92 300 1234567</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-luxury-grey flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 uppercase tracking-widest">
          <p>© 2026 Kings Vogue. All Rights Reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-gold cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gold cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
