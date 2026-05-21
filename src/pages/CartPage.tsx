import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS } from '../data/products';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, subtotal, itemCount } = useCart();
  const { formatPrice } = useCurrency();
  const recommendations = PRODUCTS.filter(p => !cart.find(c => c.id === p.id)).slice(0, 2);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <header className="mb-16">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/40 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-white font-bold">Your Cart</span>
          </nav>
          <h2 className="font-serif text-4xl md:text-5xl text-white">Your Selection</h2>
          <p className="text-white/40 text-sm mt-4 font-sans italic">{itemCount} items currently in your boutique collection.</p>
        </header>

        {itemCount === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl text-white/20 mb-8">Your collection is empty.</p>
            <Link to="/" className="inline-block px-12 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-white/5">Explore Collections</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-8">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex flex-col md:flex-row gap-8 p-8 glass rounded-[32px] transition-all card-hover">
                   <div className="w-full md:w-48 h-64 md:h-56 bg-white/5 rounded-2xl overflow-hidden">
                      <img src={item.mainImage} className="w-full h-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
                   </div>
                   <div className="flex-1 flex flex-col justify-between py-2">
                      <div className="flex justify-between items-start">
                        <div>
                           <h3 className="font-serif text-xl text-white">{item.name}</h3>
                           <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mt-2">{item.color} / {item.selectedSize}</p>
                        </div>
                        <span className="font-serif text-lg text-white/70">{formatPrice(item.price)}</span>
                      </div>
                      <div className="flex justify-between items-center mt-auto pt-8">
                        <div className="flex items-center glass rounded-xl overflow-hidden">
                           <button onClick={() => updateQuantity(item.id, item.selectedSize, -1)} className="p-3 text-white hover:bg-white/10"><Minus className="w-3 h-3" /></button>
                           <span className="px-6 text-xs font-bold text-white">{item.quantity}</span>
                           <button onClick={() => updateQuantity(item.id, item.selectedSize, 1)} className="p-3 text-white hover:bg-white/10"><Plus className="w-3 h-3" /></button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id, item.selectedSize)}
                          className="text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors flex items-center gap-2"
                        >
                          <Trash2 className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                   </div>
                </div>
              ))}

              {/* Curated Recommendations */}
              <div className="pt-20 border-t border-white/10">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 text-center mb-12">Complete Your Look</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {recommendations.map((p) => (
                    <Link key={p.id} to={`/product/${p.id}`} className="group glass p-10 flex flex-col items-center text-center transition-all card-hover rounded-[32px]">
                       <img src={p.mainImage} className="w-32 h-32 object-cover rounded-full mb-6 grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                       <h5 className="font-serif text-lg text-white">{p.name}</h5>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mt-2">{formatPrice(p.price)}</p>
                       <button className="mt-6 text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1 text-white">Shop Item</button>
                    </Link>
                   ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
               <div className="sticky top-32 space-y-8">
                 <div className="glass p-10 rounded-[32px] shadow-2xl">
                    <h3 className="font-serif text-2xl text-white mb-8 pb-4 border-b border-white/5">Summary</h3>
                    <div className="space-y-4 mb-10">
                      <div className="flex justify-between text-xs font-medium text-white/40">
                        <span>Subtotal</span>
                        <span className="text-white">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-xs font-medium text-white/40">
                        <span>Shipping</span>
                        <span className="text-white">FREE</span>
                      </div>
                      <div className="flex justify-between text-xs font-medium text-white/20 italic">
                        <span>Estimated Tax</span>
                        <span className="text-white">{formatPrice(0)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-white mb-12 pt-6 border-t border-white/5">
                       <span className="font-serif text-2xl">Total</span>
                       <span className="font-serif text-2xl">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="space-y-3">
                       <Link to="/checkout" className="block w-full py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] text-center rounded-2xl transition-transform active:scale-95 shadow-xl shadow-white/5">Proceed to Checkout</Link>
                       <Link to="/" className="block w-full py-5 glass text-white text-[10px] font-bold uppercase tracking-[0.2em] text-center rounded-2xl hover:bg-white/5 transition-colors">Continue Browsing</Link>
                    </div>
                 </div>

                 <div className="glass p-6 flex items-start gap-4 rounded-2xl">
                    <ShieldCheck className="w-5 h-5 text-white/40 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-white">Complimentary Insurance</h4>
                      <p className="text-[10px] leading-relaxed text-white/30 font-sans mt-2 italic">All shipments are fully insured by CREST STORE until signed receipt by our security-cleared couriers.</p>
                    </div>
                 </div>
               </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
