import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  { label: 'New Arrivals', path: '/' },
  { label: 'The Archive', path: '/wishlist' },
  { label: 'Women\'s Selection', path: '/' },
  { label: 'Men\'s Selection', path: '/' },
  { label: 'Objects & Objects', path: '/' },
  { label: 'The Journal', path: '/' },
  { label: 'Sustainability', path: '/' },
];

export default function SideMenu({ isOpen, onClose }: SideMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[150]"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-full max-w-sm glass z-[151] flex flex-col p-12"
          >
            <div className="flex justify-start mb-20">
              <button onClick={onClose} className="p-2 -ml-2 text-white/50 hover:text-white transition-colors">
                <X className="w-8 h-8" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col gap-8">
              {MENU_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={onClose}
                    className="group flex items-center justify-between text-2xl md:text-3xl font-serif text-white/70 hover:text-white transition-all"
                  >
                    {link.label}
                    <ArrowRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto space-y-12">
              <div className="flex gap-6">
                <Instagram className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                <Twitter className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
                <Facebook className="w-5 h-5 text-white/30 hover:text-white transition-colors cursor-pointer" />
              </div>
              <div className="text-[8px] font-bold uppercase tracking-[0.4em] text-white/20">
                CREST STORE STUDIOS NYC • LONDON • TOKYO
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
