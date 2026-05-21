import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, Search, Heart, ChevronDown, User as UserIcon, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCurrency, CurrencyCode } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import SearchOverlay from './SearchOverlay';
import SideMenu from './SideMenu';

export default function Header() {
  const { itemCount, setCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { currency, setCurrency } = useCurrency();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isCurrencyOpen, setCurrencyOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout';

  const currencies: CurrencyCode[] = ['USD', 'NGN', 'GHS', 'ZAR', 'KES', 'EUR', 'GBP'];

  return (
    <>
      <div className="fixed top-0 w-full z-[60] bg-white text-black py-2 px-6 overflow-hidden">
        <motion.div 
          animate={{ x: [0, -1440] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.4em]"
        >
          <span>Complimentary Carbon-Neutral Shipping on all selections • Limited Edition pieces now available • Personal concierge service active for Crest inquiries • &nbsp;</span>
          <span>Complimentary Carbon-Neutral Shipping on all selections • Limited Edition pieces now available • Personal concierge service active for Crest inquiries • &nbsp;</span>
        </motion.div>
      </div>
      <header className="glass fixed top-10 w-full z-50">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setMenuOpen(true)}
              className="text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              <Menu className="w-5 h-5 stroke-[1.5px]" />
            </button>
            <div className="hidden md:flex gap-6 font-medium text-xs tracking-widest uppercase text-white/70">
              <Link to="/" className="hover:text-white transition-colors">Collections</Link>
              <Link to="/" className="hover:text-white transition-colors">Journal</Link>
            </div>
          </div>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-serif text-2xl md:text-3xl tracking-tighter text-white uppercase">CREST STORE</h1>
          </Link>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4 text-[8px] font-bold tracking-[0.2em] uppercase text-white/40">
              <div className="relative">
                <button 
                  onClick={() => setCurrencyOpen(!isCurrencyOpen)}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  {currency.code} {currency.symbol}
                  <ChevronDown className={cn("w-2 h-2 transition-transform", isCurrencyOpen && "rotate-180")} />
                </button>
                
                {isCurrencyOpen && (
                  <div className="absolute top-full right-0 mt-2 py-2 w-32 glass rounded-xl border border-white/10 z-[100]">
                    {currencies.map((code) => (
                      <button
                        key={code}
                        onClick={() => {
                          setCurrency(code);
                          setCurrencyOpen(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2 hover:bg-white/10 transition-colors",
                          currency.code === code ? "text-white" : "text-white/40"
                        )}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <button 
                onClick={() => user ? setProfileOpen(!isProfileOpen) : navigate('/login')}
                className="text-white hover:opacity-60 transition-opacity cursor-pointer flex items-center gap-2"
              >
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-5 h-5 rounded-full object-cover grayscale" />
                ) : (
                  <UserIcon className="w-5 h-5 stroke-[1.5px]" />
                )}
                {user && <span className="hidden lg:block text-[8px] font-bold uppercase tracking-widest">{user.displayName?.split(' ')[0]}</span>}
              </button>

              {user && isProfileOpen && (
                <div className="absolute top-full right-0 mt-2 py-2 w-48 glass rounded-xl border border-white/10 z-[100]">
                  <div className="px-4 py-3 border-b border-white/5 mb-2">
                    <p className="text-[8px] font-bold uppercase tracking-widest text-white/40">Member Status</p>
                    <p className="text-[10px] text-white truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                        logout();
                        setProfileOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors flex items-center gap-2 text-white/40 hover:text-red-400"
                  >
                    <LogOut className="w-3 h-3" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Deactivate Session</span>
                  </button>
                </div>
              )}
            </div>
            <button 
              onClick={() => setSearchOpen(true)}
              className="hidden md:block text-white hover:opacity-60 transition-opacity cursor-pointer"
            >
              <Search className="w-5 h-5 stroke-[1.5px]" />
            </button>
            <Link to="/wishlist" className="hidden md:block relative text-white hover:opacity-60 transition-opacity">
               <Heart className={cn("w-5 h-5 stroke-[1.5px]", wishlist.length > 0 && "fill-white")} />
               {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-[8px] w-3 h-3 flex items-center justify-center rounded-full font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>
            {!isCheckout && (
              <button 
                onClick={() => setCartOpen(true)}
                className="relative group transition-transform active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5px] text-white group-hover:opacity-60 transition-opacity" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                    {itemCount}
                  </span>
                )}
              </button>
            )}
            {isCheckout && (
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">
                Secure Session
              </div>
            )}
          </div>
        </div>
      </header>
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setSearchOpen(false)} />
      <SideMenu isOpen={isMenuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
