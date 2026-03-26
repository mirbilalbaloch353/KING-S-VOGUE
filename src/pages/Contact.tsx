import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-gold uppercase tracking-widest text-xs font-bold">Get In Touch</span>
            <h1 className="text-5xl font-serif font-bold mt-4 mb-8 uppercase tracking-widest">Contact The <br /> House of Kings</h1>
            <p className="text-gray-500 font-light leading-relaxed mb-12 max-w-md">
              Whether you have a question about our collections, need styling advice, or require assistance with an order, our concierge team is here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-luxury-grey flex items-center justify-center text-gold">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Email Us</h4>
                  <p className="text-sm text-gray-500">concierge@kingsvogue.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-luxury-grey flex items-center justify-center text-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Call Us</h4>
                  <p className="text-sm text-gray-500">+92 300 1234567</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-luxury-grey flex items-center justify-center text-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs mb-1">Visit Us</h4>
                  <p className="text-sm text-gray-500">123 Luxury Lane, Fashion District<br />Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-luxury-grey p-12"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                  <input type="text" className="w-full bg-white border-b border-transparent focus:border-gold p-4 text-sm outline-none transition-all" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <input type="email" className="w-full bg-white border-b border-transparent focus:border-gold p-4 text-sm outline-none transition-all" placeholder="Enter your email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Subject</label>
                <select className="w-full bg-white border-b border-transparent focus:border-gold p-4 text-sm outline-none transition-all appearance-none">
                  <option>General Inquiry</option>
                  <option>Order Support</option>
                  <option>Styling Advice</option>
                  <option>Press & Media</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Message</label>
                <textarea rows={6} className="w-full bg-white border-b border-transparent focus:border-gold p-4 text-sm outline-none transition-all resize-none" placeholder="How can we assist you?"></textarea>
              </div>
              <button className="w-full bg-black text-white py-5 uppercase text-xs tracking-[0.3em] font-bold hover:bg-gold transition-all flex items-center justify-center gap-3">
                Send Message <Send size={16} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
