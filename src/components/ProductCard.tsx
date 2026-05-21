import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export default function ProductCard({ product }: ProductCardProps): React.JSX.Element {
  const { cart, addToCart, removeFromCart } = useCart();
  const { formatPrice } = useCurrency();

  const isInCart = cart.some(item => item.id === product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0]);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    removeFromCart(product.id, product.sizes[0]);
  };

  return (
    <Link to={`/product/${product.id}`} className="group cursor-pointer block animate-fade-in">
      <div className="relative aspect-[3/4] glass rounded-3xl overflow-hidden transition-all duration-700 mb-6">
        <motion.img
          layoutId={`image-${product.id}`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale"
          src={product.mainImage}
          referrerPolicy="no-referrer"
          data-alt={product.description}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 space-y-2">
           {product.sizes.length === 1 && (
             <button 
                onClick={isInCart ? handleRemove : handleQuickAdd}
                className={cn(
                  "w-full py-4 text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-2",
                  isInCart 
                    ? "bg-red-500/80 text-white hover:bg-red-600" 
                    : "bg-indigo-600 text-white hover:bg-indigo-500"
                )}
             >
               {isInCart ? (
                 <>
                   <Trash2 className="w-3 h-3" />
                   Remove from Selection
                 </>
               ) : (
                 <>
                   <ShoppingBag className="w-3 h-3" />
                   Add to Cart
                 </>
               )}
             </button>
           )}
           <button className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-2xl active:scale-95 transition-transform">
             View Archive
           </button>
        </div>
        {product.price > 2000 && (
          <div className="absolute top-6 left-6 px-3 py-1 glass rounded-full text-[8px] font-bold uppercase tracking-widest text-white/60">
            Rare Edition
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 px-2">
        <h3 className="font-serif text-lg tracking-tight text-white group-hover:opacity-60 transition-opacity">
          {product.name}
        </h3>
        <p className="text-sm font-sans text-white/50 font-normal">
          {product.color}
        </p>
        <span className="text-sm font-medium font-sans text-white mt-2 flex items-center gap-2">
          {formatPrice(product.price)}
          <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Available</span>
        </span>
      </div>
    </Link>
  );
}
