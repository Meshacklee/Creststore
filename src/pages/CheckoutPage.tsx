import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

// Extend window for Paystack
declare global {
  interface Window {
    PaystackPop: any;
  }
}

export default function CheckoutPage() {
  const { cart, subtotal, setCartOpen, clearCart } = useCart();
  const { currency, formatPrice, convertPrice } = useCurrency();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(user?.email || '');
  const [firstName, setFirstName] = useState(user?.displayName?.split(' ')[0] || '');
  const [lastName, setLastName] = useState(user?.displayName?.split(' ')?.slice(1)?.join(' ') || '');

  useEffect(() => {
    if (user?.email && !email) setEmail(user.email);
    if (user?.displayName && !firstName) {
      const parts = user.displayName.split(' ');
      setFirstName(parts[0]);
      setLastName(parts.slice(1).join(' '));
    }
  }, [user]);

  const shipping = 0;
  const tax = subtotal * 0.08;
  const totalUSD = subtotal + shipping + tax;

  const saveOrder = async (reference: string) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        email: email,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          size: item.selectedSize
        })),
        total: totalUSD,
        currency: currency.code,
        status: 'completed',
        reference: reference,
        createdAt: new Date().toISOString()
      });
      clearCart();
    } catch (error) {
      console.error("Error saving order: ", error);
    }
  };

  const handleVerification = async (response: any) => {
    console.log('Payment complete! Verifying Reference: ' + response.reference);
    
    try {
      // Verify transaction on backend
      const verifyResponse = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference: response.reference })
      });
      
      const verifyData = await verifyResponse.json();
      
      if (verifyData.status && verifyData.data.status === 'success') {
        await saveOrder(response.reference);
        setStep(3);
      } else {
        alert('Payment verification failed. Please contact support.');
      }
    } catch (error) {
      console.error("Verification error:", error);
      alert('We encountered an error verifying your payment. Please do not close this page and contact support with your reference: ' + response.reference);
    }
  };

  const handlePaystackPayment = () => {
    // Paystack public key from environment
    // @ts-ignore
    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY; 
    const convertedAmount = convertPrice(totalUSD);
    
    if (!publicKey) {
      alert('Payment configuration missing. Please contact administrator.');
      return;
    }
    const amount = Math.floor(convertedAmount * 100); 
    
    if (isNaN(amount) || amount <= 0) {
      alert('Invalid transaction amount. Please check your bag.');
      return;
    }

    if (typeof window.PaystackPop === 'undefined') {
      alert('Payment service is currently unavailable. Please ensure you are online and refresh.');
      return;
    }

    if (!email || !email.includes('@')) {
      alert('Please provide a valid email address before proceeding.');
      return;
    }

    try {
      const isGenerallySupported = ['NGN', 'GHS', 'USD', 'ZAR', 'KES'].includes(currency.code);
      let paymentCurrency = currency.code;
      let paymentAmount = amount;

      // If currency is not officially supported by typical Paystack regions, fallback to USD
      if (!isGenerallySupported) {
        const confirmUSD = window.confirm(`The currency ${currency.code} might not be supported by your merchant account. Would you like to process this transaction in USD equivalent?`);
        if (confirmUSD) {
          const usdAmount = Math.floor(totalUSD * 100);
          paymentCurrency = 'USD';
          paymentAmount = usdAmount;
        } else {
          return; // User cancelled
        }
      }

      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: email,
        amount: paymentAmount,
        currency: paymentCurrency,
        metadata: {
          custom_fields: [
            {
              display_name: "Customer Name",
              variable_name: "customer_name",
              value: `${firstName} ${lastName}`.trim() || "Anonymous Order"
            },
            {
              display_name: "Order Items",
              variable_name: "order_items",
              value: cart.map(i => `${i.name} (${i.selectedSize || 'Standard'})`).join(', ')
            }
          ]
        },
        callback: function(response: any) {
          handleVerification(response);
        },
        onClose: function() {
          console.log('User closed payment window');
        }
      });

      handler.openIframe();
    } catch (error: any) {
      console.error("Paystack initialization crash:", error);
      alert("Encryption failure or script block. Please disable any ad-blockers and try again.");
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Progress Header */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6 glass rounded-[32px] p-8">
          <h2 className="font-serif text-4xl text-white">Secure Checkout</h2>
          <nav className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-white' : 'text-white/20'}`}>
              <span className={`w-5 h-5 flex items-center justify-center border rounded-full text-[8px] ${step >= 1 ? 'border-white' : 'border-white/10'}`}>1</span>
              SHIPPING
            </div>
            <span className="text-white/10">/</span>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-white' : 'text-white/20'}`}>
              <span className={`w-5 h-5 flex items-center justify-center border rounded-full text-[8px] ${step >= 2 ? 'border-white' : 'border-white/10'}`}>2</span>
              PAYMENT
            </div>
            <span className="text-white/10">/</span>
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-white' : 'text-white/20'}`}>
              <span className={`w-5 h-5 flex items-center justify-center border rounded-full text-[8px] ${step >= 3 ? 'border-white' : 'border-white/10'}`}>3</span>
              REVIEW
            </div>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Form */}
          <div className="lg:col-span-7 space-y-12">
            {step === 1 && (
              <section className="space-y-10 animate-fade-in glass p-12 rounded-[40px]">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl tracking-tight text-white underline decoration-white/20 underline-offset-8">Shipping Information</h3>
                  <span className="text-[10px] font-bold text-white/20">Step 1 of 3</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                   <div className="md:col-span-2 flex flex-col gap-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Address</label>
                      <input 
                        className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-white font-sans text-sm text-white placeholder:text-white/20" 
                        placeholder="alexander@sterling.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        required
                      />
                   </div>
                   <div className="flex flex-col gap-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">First Name</label>
                      <input 
                        className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-white font-sans text-sm text-white placeholder:text-white/20" 
                        placeholder="Alexander"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                   </div>
                   <div className="flex flex-col gap-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Last Name</label>
                      <input 
                        className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-white font-sans text-sm text-white placeholder:text-white/20" 
                        placeholder="Sterling"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                   </div>
                   <div className="md:col-span-2 flex flex-col gap-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Address</label>
                      <input className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-white font-sans text-sm text-white placeholder:text-white/20" placeholder="124 Fifth Avenue, Suite 400" />
                   </div>
                   {[
                    { label: 'City', placeholder: 'New York' },
                    { label: 'Postal Code', placeholder: '10011' }
                   ].map(field => (
                    <div key={field.label} className="flex flex-col gap-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">{field.label}</label>
                      <input className="bg-transparent border-b border-white/10 py-3 outline-none focus:border-white font-sans text-sm text-white placeholder:text-white/20" placeholder={field.placeholder} />
                    </div>
                   ))}
                </div>

                <div className="pt-8">
                  <h3 className="font-serif text-xl mb-8 text-white">Delivery Method</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-6 glass rounded-2xl cursor-pointer hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-4">
                        <input type="radio" name="shipping" checked readOnly className="accent-indigo-500" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white">Standard Boutique Shipping</p>
                          <p className="text-[10px] text-white/30 mt-1 italic">3-5 business days • Complimentary</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-white/70">Free</span>
                    </label>
                    <label className="flex items-center justify-between p-6 glass rounded-2xl cursor-pointer hover:bg-white/5 transition-colors opacity-50">
                      <div className="flex items-center gap-4">
                        <input type="radio" name="shipping" className="accent-indigo-500" />
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white">Priority Courier Express</p>
                          <p className="text-[10px] text-white/30 mt-1 italic">Next business day • Fully Insured</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-white/70">$25.00</span>
                    </label>
                  </div>
                </div>

                <button 
                  onClick={() => setStep(2)}
                  className="w-full md:w-auto px-16 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-white/5 transition-transform active:scale-95"
                >
                  Continue to Payment
                </button>
              </section>
            )}

            {step === 2 && (
              <section className="space-y-10 animate-fade-in glass p-12 rounded-[40px]">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl tracking-tight text-white">Payment Details</h3>
                  <span className="text-[10px] font-bold text-white/20">Step 2 of 3</span>
                </div>
                <div className="p-20 glass border-dashed border-white/10 rounded-3xl text-center space-y-6">
                   <p className="font-serif text-white/40 text-lg italic tracking-wide">
                     Paystack Secure Checkout will open for your selection of {formatPrice(totalUSD)}.
                   </p>
                   {['EUR', 'GBP'].includes(currency.code) && (
                     <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest bg-amber-400/5 py-2 px-4 rounded-lg border border-amber-400/10">
                       Note: {currency.code} might not be supported by your merchant account. Try NGN or USD if payment fails.
                     </p>
                   )}
                   <div className="flex flex-col items-center gap-2">
                     <p className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold">Encrypted Session Secured</p>
                     <p className="text-[10px] uppercase tracking-widest text-white/20 italic">Currencies typically supported: NGN, GHS, USD, ZAR, KES</p>
                   </div>
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                  <button 
                    onClick={handlePaystackPayment}
                    className="flex-1 px-16 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-white/5 active:scale-95 transition-transform"
                  >
                    Launch Paystack Gateway
                  </button>
                  <button 
                    onClick={() => setStep(1)}
                    className="px-8 py-5 glass text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl hover:bg-white/5 transition-colors"
                  >
                    Back
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="space-y-12 animate-fade-in text-center py-24 glass rounded-[40px] px-12">
                <div className="w-20 h-20 bg-indigo-500 text-white flex items-center justify-center rounded-full mx-auto mb-8 shadow-2xl shadow-indigo-500/20">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="font-serif text-3xl text-white">Thank You for Your Patronage</h3>
                <p className="text-white/40 max-w-sm mx-auto text-sm leading-relaxed font-sans">Your selection has been curated and is being prepared for secure transit. A confirmation has been sent to your architectural studio.</p>
                <div className="pt-12">
                  <Link to="/" className="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-white/20 pb-2 text-white hover:border-white transition-colors">Return to Collections</Link>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-5">
            <div className="glass p-10 rounded-[32px] sticky top-32">
              <h3 className="font-serif text-xl border-b border-white/5 pb-6 mb-8 text-white">Order Summary</h3>
              
              <div className="space-y-6 max-h-[350px] overflow-y-auto no-scrollbar mb-10">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 items-center">
                    <div className="w-20 h-28 bg-white/5 shrink-0 rounded-2xl overflow-hidden">
                      <img src={item.mainImage} className="w-full h-full object-cover grayscale opacity-60" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex flex-col justify-between h-24">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-white">{item.name}</p>
                        <p className="text-[10px] text-white/30 mt-2 uppercase leading-none font-sans italic">{item.selectedSize} / {item.color}</p>
                      </div>
                      <p className="text-[10px] font-bold text-indigo-400 tracking-widest">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-white/5 space-y-4 mb-10">
                <div className="flex justify-between text-xs font-medium text-white/40">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-white/40">
                  <span>Boutique Shipping</span>
                  <span className="text-white">Gratis</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-white/20 italic">
                  <span>Estimated Duty</span>
                  <span className="text-white">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between items-center text-white pt-6 border-t border-white/10">
                  <span className="font-serif text-2xl">Total</span>
                  <span className="font-serif text-2xl">{formatPrice(totalUSD)}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <input className="flex-1 bg-transparent border-b border-white/5 py-3 text-[10px] uppercase font-bold tracking-widest outline-none focus:border-white text-white placeholder:text-white/10" placeholder="ACCESS CODE" />
                <button className="text-[10px] font-bold uppercase tracking-widest p-2 text-white/40 hover:text-white transition-colors">Apply</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
