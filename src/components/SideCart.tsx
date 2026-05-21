import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function SideCart() {
  const { cart, isCartOpen, setCartOpen, updateQuantity, removeFromCart, subtotal, itemCount } = useCart();
  const { formatPrice } = useCurrency();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md glass z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="font-serif text-xl">Your Selection</h2>
                <span className="text-[10px] bg-white text-black px-2 py-0.5 rounded-full font-bold">
                  {itemCount}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag className="w-12 h-12 mb-4 stroke-[1px]" />
                  <p className="font-serif text-lg">Your collection is empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 group">
                    <div className="w-20 h-28 bg-white/5 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={item.mainImage}
                        className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-serif text-white">{item.name}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mt-1">
                          {item.color} / {item.selectedSize}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center glass rounded-lg overflow-hidden h-8">
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                            className="px-2 hover:bg-white/10"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-[10px] font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                            className="px-2 hover:bg-white/10"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs font-bold text-white/60">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            className="text-[8px] uppercase tracking-tighter text-white/20 hover:text-red-400 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-white/10 bg-white/5 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-white/40">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-white/40">
                    <span>Shipping</span>
                    <span className="text-indigo-400 font-bold uppercase tracking-widest">Gratis</span>
                  </div>
                  <div className="flex justify-between text-lg font-serif pt-4 text-white">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="block w-full py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] text-center rounded-2xl shadow-xl shadow-white/5 active:scale-95 transition-transform"
                  >
                    Checkout Now
                  </Link>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="block w-full py-5 glass text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl hover:bg-white/5"
                  >
                    Keep Browsing
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
