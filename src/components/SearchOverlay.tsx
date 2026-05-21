import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, X, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = query 
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isOpen]);

  const handleSelect = (id: string) => {
    navigate(`/product/${id}`);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[200] flex flex-col p-6 md:p-20"
        >
          <button 
            onClick={onClose}
            className="absolute top-10 right-10 p-3 hover:bg-white/10 rounded-full transition-colors text-white"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="max-w-4xl mx-auto w-full pt-20">
            <div className="relative">
              <SearchIcon className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-white/30" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the archives..."
                className="w-full bg-transparent border-b border-white/10 py-6 pl-12 text-3xl md:text-5xl font-serif text-white outline-none focus:border-white transition-colors placeholder:text-white/10"
              />
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Quick Selection</h3>
                {results.length > 0 ? (
                  <div className="space-y-4">
                    {results.slice(0, 5).map(p => (
                      <button 
                        key={p.id} 
                        onClick={() => handleSelect(p.id)}
                        className="flex items-center justify-between w-full p-4 glass rounded-2xl group hover:bg-white/10 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <img src={p.mainImage} className="w-12 h-16 object-cover rounded-lg grayscale" referrerPolicy="no-referrer" />
                          <div className="text-left">
                            <p className="text-sm font-serif">{p.name}</p>
                            <p className="text-[10px] text-white/40 uppercase tracking-widest">{p.category}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="font-serif text-white/20 text-lg">No results found for your search.</p>
                )}
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-6">Trending Searches</h3>
                  <div className="flex flex-wrap gap-3">
                    {['Outerwear', 'Silk', 'Architectural', 'Knitwear', 'Tote'].map(tag => (
                      <button 
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-6 py-2 glass rounded-full text-xs font-medium hover:bg-white text-black transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="glass p-8 rounded-3xl">
                   <h4 className="font-serif text-xl mb-4">Newsletter Exclusive</h4>
                   <p className="text-sm text-white/40 mb-6">Join our private list for early access to sculptural limited editions.</p>
                   <div className="flex gap-2">
                     <input className="flex-1 bg-white/5 border-b border-white/10 px-4 py-2 text-xs outline-none focus:border-white" placeholder="EMAIL ADDRESS" />
                     <button className="text-[10px] font-bold uppercase tracking-widest">Join</button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
