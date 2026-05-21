import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <header className="mb-16 text-center max-w-xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Archive Selection</h2>
          <p className="text-white/40 text-sm leading-relaxed italic">
            Your saved pieces, curated for future consideration. Archive items are held until seasonal rotation or stock exhaustion.
          </p>
        </header>

        {wishlist.length === 0 ? (
          <div className="py-24 glass rounded-[40px] text-center max-w-2xl mx-auto border-dashed border-white/10">
            <Heart className="w-12 h-12 text-white/10 mx-auto mb-6 stroke-[1px]" />
            <p className="font-serif text-2xl text-white/20 mb-8 italic">Your archive is currently empty.</p>
            <Link to="/" className="inline-block px-12 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.3em] rounded-2xl shadow-xl shadow-white/5 transition-transform active:scale-95">Explore Collections</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.map((product) => (
              <div key={product.id} className="glass rounded-[32px] overflow-hidden group">
                 <div className="aspect-[3/4] relative overflow-hidden">
                    <img 
                      src={product.mainImage} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                       <button 
                        onClick={() => addToCart(product, product.sizes[0])}
                        className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform"
                       >
                          <ShoppingBag className="w-5 h-5" />
                       </button>
                    </div>
                 </div>
                 <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h3 className="font-serif text-xl mb-1">{product.name}</h3>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">{product.category}</p>
                       </div>
                       <span className="font-serif tracking-tighter">${product.price.toLocaleString()}</span>
                    </div>
                    <div className="flex gap-3">
                       <Link 
                        to={`/product/${product.id}`}
                        className="flex-1 py-3 glass rounded-xl text-[8px] font-bold uppercase tracking-widest text-center hover:bg-white/10"
                       >
                        View Details
                       </Link>
                       <button 
                        onClick={() => toggleWishlist(product)}
                        className="px-4 py-3 glass rounded-xl text-[8px] font-bold uppercase tracking-widest hover:bg-red-500 transition-colors"
                       >
                          Remove
                       </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-32 p-12 glass rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-12">
           <div className="max-w-md">
             <h3 className="font-serif text-2xl mb-4">Private Archives</h3>
             <p className="text-sm text-white/30 leading-relaxed font-sans">
               Create a member profile to synchronize your archives across devices and receive architectural insights curated by our creative studio.
             </p>
           </div>
           <button className="px-12 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl flex items-center gap-4 group">
             Sign In to Archive
             <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
           </button>
        </div>
      </div>
    </div>
  );
}
