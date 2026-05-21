import React, { useState, useMemo } from 'react';
import { ChevronDown, Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { cn } from '../lib/utils';

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('Newest');

  const categories = useMemo(() => ['All', ...new Set(PRODUCTS.map(p => p.category))], []);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [activeCategory, sortBy]);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/40">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li>/</li>
            <li><a href="#" className="hover:text-white transition-colors">Collections</a></li>
            <li>/</li>
            <li className="text-white font-bold">{activeCategory === 'All' ? "Women's Ready-To-Wear" : activeCategory}</li>
          </ol>
        </nav>

        {/* Header content unchanged for brevity but integrated with filtered results count */}
        <header className="mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4 leading-tight">
            Elevate your prime with our<br />Best collections
          </h2>
          <p className="text-white/60 max-w-2xl text-sm leading-relaxed">
            A curated selection of architectural silhouettes and {filteredProducts.length} unique pieces, designed for the modern individual who values quiet luxury and distinct style.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="sticky top-[72px] z-40 glass rounded-2xl mb-12 px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <button className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-white uppercase hover:opacity-60 transition-opacity">
                <Filter className="w-4 h-4 stroke-[1.5px]" />
                Filter
              </button>
              <span className="hidden md:block h-4 w-px bg-white/10"></span>
              <div className="hidden md:flex gap-6">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "text-[10px] uppercase tracking-widest transition-all",
                      activeCategory === cat ? "text-white border-b border-white pb-1" : "text-white/50 hover:text-white"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative group flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-white/70 cursor-pointer">
              Sort By: {sortBy}
              <ChevronDown className="w-4 h-4 stroke-[1.5px]" />
              
              <div className="absolute top-full right-0 mt-2 glass rounded-xl py-4 px-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-[200px]">
                {['Newest', 'Price: Low to High', 'Price: High to Low'].map((option) => (
                   <button 
                    key={option} 
                    onClick={() => setSortBy(option)}
                    className="block w-full text-left py-2 hover:text-white transition-colors"
                   >
                    {option}
                   </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-20">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="font-serif text-2xl text-white/20 italic">No pieces currently match your selected filters.</p>
          </div>
        )}

        {/* Pagination logic would go here if needed */}

        {/* Pagination placeholder */}
        <div className="mt-32 flex justify-center border-t border-gray-100 pt-16">
           <nav className="flex items-center gap-8 text-[10px] font-bold tracking-widest uppercase">
              <button className="text-gray-300 cursor-not-allowed">Previous</button>
              <div className="flex gap-6">
                <span className="text-black border-b border-black">01</span>
                <span className="text-gray-400 hover:text-black cursor-pointer">02</span>
                <span className="text-gray-400 hover:text-black cursor-pointer">03</span>
              </div>
              <button className="text-black hover:opacity-60">Next</button>
           </nav>
        </div>
      </div>
    </div>
  );
}
