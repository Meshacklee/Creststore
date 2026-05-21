import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Gavel, Mail, Lock, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

export default function LoginPage() {
  const { signInWithGoogle, signInWithEmail, signUpWithEmail } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/';

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await signUpWithEmail(email, password, name);
      } else {
        await signInWithEmail(email, password);
      }
      navigate(from, { replace: true });
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please sign in instead.');
      } else if (err.code === 'auth/invalid-credential') {
        setError('Invalid email or password. Please check your credentials.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak. Please use at least 6 characters.');
      } else if (err.code === 'auth/user-not-found') {
        setError('No account found with this email. Please register first.');
      } else if (err.code === 'auth/wrong-password') {
        setError('Incorrect password. Please try again.');
      } else {
        setError(err?.message || 'Authentication failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass p-10 rounded-[40px] border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
            <LogIn className="w-8 h-8 text-black" />
          </div>
          <h1 className="font-serif text-3xl text-white mb-2">
            {isRegister ? 'Join Crest Store' : 'Access Crest Store'}
          </h1>
          <p className="text-white/40 text-[8px] uppercase tracking-[0.4em] font-bold">
            {isRegister ? 'Boutique Registration' : 'Boutique Membership'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          {isRegister && (
            <div className="flex flex-col gap-2">
              <label className="text-[8px] font-bold uppercase tracking-widest text-white/40 ml-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                <input 
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alexander Sterling"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs text-white outline-none focus:border-white/30 transition-colors placeholder:text-white/10"
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-[8px] font-bold uppercase tracking-widest text-white/40 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sterling@elevation.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs text-white outline-none focus:border-white/30 transition-colors placeholder:text-white/10"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[8px] font-bold uppercase tracking-widest text-white/40 ml-1">Security Key / Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs text-white outline-none focus:border-white/30 transition-colors placeholder:text-white/10"
              />
            </div>
          </div>

          {error && (
            <p className="text-[10px] text-red-400/80 bg-red-400/5 py-3 px-4 rounded-xl border border-red-400/10 text-center animate-pulse">
              {error}
            </p>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-white/5 active:scale-95 transition-transform hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Processing...' : isRegister ? 'Initialize Account' : 'Authenticate Credentials'}
          </button>
        </form>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <div className="relative flex justify-center text-[8px] uppercase tracking-widest font-bold">
            <span className="bg-[#0a0a0a] px-4 text-white/20">The Unified Entry</span>
          </div>
        </div>

        <div className="space-y-4 mb-10">
          <button 
            onClick={handleGoogleLogin}
            className="w-full py-4 glass border border-white/10 flex items-center justify-center gap-3 rounded-2xl hover:bg-white/5 transition-all active:scale-95"
          >
            <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-white">OAuth via Google Engine</span>
          </button>
        </div>

        <div className="text-center">
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-[10px] items-center gap-2 font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            {isRegister ? 'Already an associate? Sign In' : 'New to CREST STORE? Register'}
          </button>
        </div>

        <p className="text-center text-[10px] text-white/20 leading-relaxed mt-10 italic">
          By entering Crest Store, you agree to our curation protocols and architectural confidentiality terms.
        </p>
      </motion.div>
    </div>
  );
}
