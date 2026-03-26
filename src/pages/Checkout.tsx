import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../CartContext';

export const Checkout: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const { cart, cartTotal } = useCart();
  const shipping = 15;
  const tax = cartTotal * 0.05;
  const total = cartTotal + shipping + tax;

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-serif font-bold uppercase tracking-widest mb-8 flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-black text-white text-xs flex items-center justify-center">1</span>
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="FIRST NAME" className="bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <input type="text" placeholder="LAST NAME" className="bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <input type="email" placeholder="EMAIL ADDRESS" className="md:col-span-2 bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <input type="text" placeholder="PHONE NUMBER" className="md:col-span-2 bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <input type="text" placeholder="SHIPPING ADDRESS" className="md:col-span-2 bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <input type="text" placeholder="CITY" className="bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <input type="text" placeholder="POSTAL CODE" className="bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold uppercase tracking-widest mb-8 flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-black text-white text-xs flex items-center justify-center">2</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="flex items-center justify-between p-6 border-2 border-black bg-luxury-grey">
                  <div className="flex items-center gap-4">
                    <CreditCard size={20} />
                    <span className="text-xs font-bold uppercase tracking-widest">Credit / Debit Card</span>
                  </div>
                  <CheckCircle2 size={16} className="text-gold" />
                </button>
                <button className="flex items-center justify-between p-6 border-2 border-transparent bg-luxury-grey hover:border-black transition-all">
                  <div className="flex items-center gap-4">
                    <Truck size={20} />
                    <span className="text-xs font-bold uppercase tracking-widest">Cash on Delivery</span>
                  </div>
                </button>
              </div>
              
              <div className="mt-8 space-y-4">
                <input type="text" placeholder="CARD NUMBER" className="w-full bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="EXPIRY (MM/YY)" className="bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                  <input type="text" placeholder="CVV" className="bg-luxury-grey p-4 text-xs uppercase tracking-widest outline-none focus:ring-1 focus:ring-gold" />
                </div>
              </div>
            </div>

            <button className="w-full bg-black text-white py-6 uppercase text-sm tracking-[0.4em] font-bold hover:bg-gold transition-all">
              Complete Order
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-luxury-grey p-8 sticky top-32">
              <h3 className="text-xl font-serif font-bold uppercase tracking-widest mb-8">Order Summary</h3>
              <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <img src={item.images[0]} alt={item.name} className="w-16 h-20 object-cover" />
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest">{item.name}</h4>
                      <p className="text-[10px] text-gray-500 mt-1">SIZE: {item.selectedSize} | QTY: {item.quantity}</p>
                      <p className="text-xs font-bold mt-1">${item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-300">
                <div className="flex justify-between text-xs uppercase tracking-widest font-bold">
                  <span className="text-gray-500">Subtotal</span>
                  <span>${cartTotal}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest font-bold">
                  <span className="text-gray-500">Shipping</span>
                  <span>${shipping}</span>
                </div>
                <div className="flex justify-between text-xs uppercase tracking-widest font-bold">
                  <span className="text-gray-500">Tax (5%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg uppercase tracking-[0.2em] font-bold pt-4 border-t border-gray-300">
                  <span>Total</span>
                  <span className="text-gold">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-[10px] text-gray-500 uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-gold" />
                  <span>Secure 256-bit SSL Encryption</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-gray-500 uppercase tracking-widest">
                  <Truck size={14} className="text-gold" />
                  <span>Insured Global Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
