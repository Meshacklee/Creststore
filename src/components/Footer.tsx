import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="glass border-t-0 mt-20 rounded-t-[40px]">
      <div className="w-full py-20 px-6 md:px-16 flex flex-col items-center border-b border-white/5 mb-16">
        <h3 className="font-serif text-3xl md:text-4xl text-center mb-6">Join the Registry</h3>
        <p className="text-white/40 text-sm text-center mb-8 max-w-sm">Receive archival access and sculptural insights from the CREST STORE creative studio.</p>
        <form onSubmit={handleSubscribe} className="w-full max-w-md flex flex-col md:flex-row gap-4">
           <input 
            required 
            type="email" 
            placeholder="EMAIL ADDRESS" 
            className="flex-1 bg-white/5 border-b border-white/10 px-6 py-4 text-[10px] font-bold tracking-[0.2em] outline-none focus:border-white transition-all text-white placeholder:text-white/20" 
           />
           <button 
            type="submit"
            className="px-10 py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:opacity-90 transition-opacity whitespace-nowrap"
           >
            {subscribed ? 'Patronized' : 'Subscribe'}
           </button>
        </form>
        {subscribed && (
          <p className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 mt-4 animate-fade-in">Verification sent to your correspondence.</p>
        )}
      </div>

      <div className="w-full pb-20 px-6 md:px-16 flex flex-col md:flex-row justify-between items-start max-w-[1440px] mx-auto gap-12 text-white">
        <div className="flex flex-col gap-6 max-w-sm">
          <h2 className="font-serif text-3xl tracking-tighter uppercase">CREST STORE</h2>
          <p className="text-sm leading-relaxed text-white/50 font-sans">
            Elevate your prime with our Best collections. 
            Designed for those who seek the extraordinary in the understated.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto">
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-2 opacity-50">Company</h4>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Our Story</Link>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Sustainability</Link>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Journal</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-2 opacity-50">Support</h4>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Contact</Link>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Shipping</Link>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Returns</Link>
          </div>
          <div className="flex flex-col gap-3 col-span-2 md:col-span-1">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-2 opacity-50">Legal</h4>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="text-xs text-white/70 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-[10px] text-white/30 uppercase tracking-widest text-center">
          © 2024 CREST STORE. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-6 opacity-40">
          <span className="text-[10px] font-bold">VISA</span>
          <span className="text-[10px] font-bold">AMEX</span>
          <span className="text-[10px] font-bold uppercase tracking-widest">STRIPE</span>
        </div>
      </div>
    </footer>
  );
}
