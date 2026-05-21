import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Truck, Verified, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useCurrency } from '../context/CurrencyContext';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

export default function ProductPage() {
  const { id } = useParams();
  const location = useLocation();
  const product = PRODUCTS.find((p) => p.id === id);
  const { cart, addToCart, removeFromCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { recentlyViewed, addToRecentlyViewed } = useRecentlyViewed();
  const { formatPrice } = useCurrency();
  const [selectedSize, setSelectedSize] = useState(product?.sizes.length === 1 ? product.sizes[0] : '');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product);
    }
  }, [id, product]);

  if (!product) return <div className="pt-32 text-center font-serif text-2xl">Product not found.</div>;

  const relatedProducts = PRODUCTS
    .filter(p => p.id !== product.id && (p.category === product.category || p.price > 2000))
    .slice(0, 4);

  const isInCart = cart.some(item => item.id === product.id && item.selectedSize === selectedSize);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    if (isInCart) {
      removeFromCart(product.id, selectedSize);
    } else {
      setIsAdding(true);
      addToCart(product, selectedSize);
      setTimeout(() => setIsAdding(false), 2000);
    }
  };

  const isFavorited = isInWishlist(product.id);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/40">
            <li><Link to="/" className="hover:text-white transition-colors">Collections</Link></li>
            <li>/</li>
            <li><Link to="/" className="hover:text-white transition-colors">{product.category}</Link></li>
            <li>/</li>
            <li className="text-white font-bold">{product.name}</li>
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Gallery */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="col-span-1 md:col-span-2 aspect-[4/5] glass rounded-[40px] overflow-hidden">
                <motion.img 
                  layoutId={`image-${product.id}`}
                  src={product.mainImage} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
             </div>
             {product.gallery.map((img, idx) => (
                <div key={idx} className="aspect-[4/5] glass rounded-3xl overflow-hidden">
                  <img src={img} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" referrerPolicy="no-referrer" />
                </div>
             ))}
          </div>

          {/* Details Sidebar */}
          <div className="w-full lg:w-[400px] flex flex-col pt-4">
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase mb-2">New Arrival</span>
            <h1 className="font-serif text-3xl md:text-4xl text-white leading-tight mb-4">{product.name}</h1>
            <p className="font-serif text-xl text-white mb-8">{formatPrice(product.price)}</p>

            <div className="mb-8">
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 mb-4 block">Color / {product.color}</label>
              <div className="flex gap-4">
                <button className="w-8 h-8 rounded-full border border-white p-0.5"><div className="w-full h-full rounded-full bg-indigo-950" /></button>
                <button className="w-8 h-8 rounded-full border border-white/10 p-0.5 hover:border-white transition-colors"><div className="w-full h-full rounded-full bg-white/10" /></button>
              </div>
            </div>

            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">Select Size</label>
                <button className="text-[10px] uppercase tracking-widest text-white/40 underline hover:text-white">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "py-3 glass rounded-xl text-xs font-medium transition-all",
                      selectedSize === size 
                        ? "bg-white text-black border-white" 
                        : "text-white hover:bg-white/10"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-12">
              <button 
                onClick={handleAddToCart}
                disabled={!selectedSize || (isAdding && !isInCart)}
                className={cn(
                  "w-full py-5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-white/5",
                  isInCart
                    ? "bg-red-500/80 text-white hover:bg-red-600"
                    : isAdding 
                      ? "bg-indigo-500 text-white" 
                      : "bg-white text-black hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed"
                )}
              >
                {isInCart ? 'Remove from Selection' : isAdding ? 'En Route to Boutique' : 'Add to Selection'}
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={cn(
                  "w-full py-5 glass text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl transition-all flex items-center justify-center gap-2",
                  isFavorited ? "bg-white text-black" : "text-white hover:bg-white/10"
                )}
              >
                <Heart className={cn("w-4 h-4", isFavorited && "fill-current")} />
                {isFavorited ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col gap-4">
               <div className="flex items-center gap-4 text-white/40">
                  <Truck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Complimentary Express Shipping</span>
               </div>
               <div className="flex items-center gap-4 text-white/40">
                  <Verified className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Authenticity Guaranteed</span>
               </div>
            </div>
          </div>
        </div>

        {/* Detailed Description Section */}
        <section className="mt-32 pt-20 border-t border-white/10">
          <div className="max-w-4xl">
            <h3 className="font-serif text-2xl text-white mb-12">Product Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-6">
                <p className="text-lg text-white/60 font-sans leading-relaxed">
                  {product.description}
                </p>
                <p className="text-sm text-white/30 font-sans leading-loose italic">
                  Note: Architectural garments are designed with specific proportions. We recommend following the sculptural fit intended by the silhouette.
                </p>
              </div>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white">
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Material</span><span className="text-white/40 font-normal">{product.details.material}</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Lining</span><span className="text-white/40 font-normal">{product.details.lining}</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Care</span><span className="text-white/40 font-normal">{product.details.care}</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Origin</span><span className="text-white/40 font-normal">{product.details.origin}</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="mt-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h3 className="font-serif text-2xl text-white mb-2">Customer Reviews</h3>
              <div className="flex items-center gap-3">
                <div className="flex text-white">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">4.9 Based on 124 Reviews</span>
              </div>
            </div>
            <button className="px-10 py-5 glass text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-white/10 transition-all text-white">Write a Review</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { author: 'JONATHAN R.', date: 'Oct 12, 2023', title: '"A Timeless Masterpiece"', content: "The quality is unparalleled. I've owned many high-end coats, but the weight and drape of this wool are something truly special." },
              { author: 'ELARA W.', date: 'Sep 28, 2023', title: '"Exquisite Tailoring"', content: "Perfect silhouette. It fits exactly as described—sharp shoulders but a comfortable fluidity through the body. Worth every cent." },
              { author: 'MARCUS T.', date: 'Sep 15, 2023', title: '"Understated Luxury"', content: "Exactly what I was looking for. No loud branding, just incredible material and a shape that speaks for itself." }
            ].map((review, i) => (
              <div key={i} className="glass p-10 flex flex-col h-full rounded-[32px]">
                <div className="flex justify-between mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">{review.author}</span>
                  <span className="text-[10px] font-medium text-white/30">{review.date}</span>
                </div>
                <h4 className="font-serif text-lg text-white mb-4">{review.title}</h4>
                <p className="text-sm text-white/50 leading-relaxed font-sans">{review.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-40">
            <header className="mb-16 text-center">
              <h3 className="font-serif text-3xl md:text-4xl text-white mb-4">Related Pieces</h3>
              <p className="text-white/40 text-sm italic">Further curation from the archives based on your selection.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 1 && (
          <section className="mt-40 pt-20 border-t border-white/5">
            <header className="mb-12">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Recently Viewed</h3>
            </header>
            <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar">
              {recentlyViewed.filter(p => p.id !== product.id).map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="shrink-0 w-40 group">
                  <div className="aspect-[3/4] glass rounded-2xl overflow-hidden mb-4">
                    <img src={p.mainImage} className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <p className="font-serif text-xs text-white/60 group-hover:text-white transition-colors truncate">{p.name}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
