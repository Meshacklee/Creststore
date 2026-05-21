import React from 'react';
import { Home, Grid, Search, ShoppingBag, User, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { cn } from '../lib/utils';

export default function MobileNav() {
  const location = useLocation();
  const { itemCount } = useCart();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Grid, label: 'Collection', path: '/' },
    { icon: Heart, label: 'Archive', path: '/wishlist' },
    { icon: ShoppingBag, label: 'Cart', path: '/cart', badge: itemCount },
    { icon: User, label: 'Login', path: '/checkout' },
  ];

  return (
    <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] flex justify-around items-center h-16 glass rounded-2xl z-50 px-4">
      {navItems.map((item) => (
        <Link
          key={item.label}
          to={item.path}
          className={cn(
            "flex flex-col items-center justify-center transition-all px-3 py-1 rounded-xl",
            location.pathname === item.path ? "text-white bg-white/20" : "text-white/50"
          )}
        >
          <div className="relative">
            <item.icon className="w-5 h-5 stroke-[1.5px]" />
            {item.badge !== undefined && item.badge > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-black text-[8px] w-3 h-3 flex items-center justify-center rounded-full font-bold">
                {item.badge}
              </span>
            )}
          </div>
          <span className="text-[8px] mt-1 tracking-tight font-bold uppercase">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
