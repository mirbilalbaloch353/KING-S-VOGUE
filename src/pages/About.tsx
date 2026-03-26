import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const About: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920" 
          alt="Our Story" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-6">
          <span className="text-gold uppercase tracking-[0.4em] text-sm font-bold mb-4 block">Established 2026</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold uppercase tracking-widest">Our Legacy</h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <span className="text-gold uppercase tracking-widest text-xs font-bold">The Philosophy</span>
            <h2 className="text-5xl font-serif font-bold leading-tight uppercase tracking-widest">Crafted for <br /> Modern Kings</h2>
            <p className="text-gray-600 font-light leading-relaxed text-lg">
              Kings Vogue was born from a simple yet powerful vision: to redefine masculine elegance for the 21st century. We believe that true luxury isn't just about the price tag—it's about the confidence that comes from wearing something crafted with soul.
            </p>
            <p className="text-gray-600 font-light leading-relaxed">
              Our journey began in the heart of Lahore, where traditional craftsmanship meets global fashion trends. Every piece in our collection is a testament to our commitment to quality, from the selection of premium Italian fabrics to the final gold-plated hardware.
            </p>
            <div className="pt-8">
              <button 
                onClick={() => onNavigate('shop')}
                className="bg-black text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-gold transition-all flex items-center gap-3"
              >
                Explore The Collection <ArrowRight size={16} />
              </button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1550246140-29f40b909e5a?auto=format&fit=crop&q=80&w=800" 
              alt="Craftsmanship" 
              className="w-full h-[600px] object-cover luxury-shadow"
            />
            <div className="absolute -bottom-10 -left-10 bg-gold p-12 text-white hidden md:block">
              <span className="text-4xl font-bold block mb-2">100%</span>
              <span className="text-xs uppercase tracking-widest font-bold">Handcrafted Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-luxury-grey">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { title: "Quality First", desc: "We source only the finest materials from around the world, ensuring every garment stands the test of time." },
            { title: "Modern Masculinity", desc: "Our designs celebrate the strength and confidence of the modern man, blending classic silhouettes with bold details." },
            { title: "Ethical Legacy", desc: "We are committed to fair labor practices and sustainable sourcing, building a brand that respects both people and planet." }
          ].map((value, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-1 bg-gold mx-auto mb-8" />
              <h3 className="text-xl font-serif font-bold uppercase tracking-widest">{value.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
