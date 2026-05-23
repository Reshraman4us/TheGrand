'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, CreditCard, Apple, Wallet, CheckCircle2, ChevronRight, MapPin } from 'lucide-react';

export default function OrderNowSection() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');

  return (
    <section id="order" className="py-32 bg-brand-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand-gold font-mono text-sm tracking-[0.3em] uppercase block mb-4">Direct Fulfillment</span>
          <h2 className="font-serif text-5xl md:text-7xl text-white mb-6">ONE-CLICK <span className="italic text-brand-gold">SATISFACTION</span></h2>
          <p className="text-white/40 max-w-xl mx-auto font-light">Skip the line. Order directly from our kitchen for immediate prioritized fulfillment and live arrival tracking.</p>
        </div>

        <div className="max-w-4xl mx-auto glass rounded-[3rem] p-1 md:p-2 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.6)]">
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
            {/* Sidebar Stats/Info */}
            <div className="md:col-span-4 bg-white/5 p-10 rounded-[2.5rem] flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.4em] text-brand-gold uppercase mb-10">Order Status</h4>
                <div className="space-y-8">
                  {[
                    { label: "Kitchen Status", value: "Operating at 94%", active: true },
                    { label: "Est. Prep Time", value: "12-18 Minutes", active: true },
                    { label: "Delivery Availability", value: "USA-Wide (NYC Priority)", active: false }
                  ].map((stat, i) => (
                    <div key={i}>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-2">{stat.label}</p>
                      <p className={`text-sm ${stat.active ? 'text-white' : 'text-white/50'}`}>{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10 border-t border-white/5">
                <div className="flex items-center space-x-3 text-brand-gold">
                  <div className="w-2 h-2 bg-brand-gold rounded-full animate-ping" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Live Tracking Enabled</span>
                </div>
              </div>
            </div>

            {/* Main Interface */}
            <div className="md:col-span-8 p-10 md:p-16 flex flex-col">
              <div className="flex items-center space-x-8 mb-12">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      step >= s ? 'bg-brand-gold text-white' : 'bg-white/5 text-white/20'
                    }`}>
                      {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                    </div>
                    <span className={`text-[10px] font-bold tracking-widest uppercase ${
                      step >= s ? 'text-white' : 'text-white/20'
                    }`}>
                      {s === 1 ? 'Cart' : s === 2 ? 'Payment' : 'Complete'}
                    </span>
                    {s < 3 && <div className="w-8 h-[1px] bg-white/10" />}
                  </div>
                ))}
              </div>

              <div className="flex-1">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/10">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-xl overflow-hidden bg-brand-black">
                            <img src="/src/assets/images/signature_dish_steak_1779119668435.png" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <h5 className="text-white font-bold text-sm">Dry-Aged Wagyu Ribeye</h5>
                            <p className="text-white/40 text-[10px] uppercase tracking-widest">Qty: 1 • Rare • Gold finish</p>
                          </div>
                        </div>
                        <span className="text-brand-gold font-serif text-xl">$85.00</span>
                      </div>

                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-white/40">Subtotal</span>
                          <span className="text-white font-medium">$85.00</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/40">Premium Tax (8.875%)</span>
                          <span className="text-white font-medium">$7.54</span>
                        </div>
                        <div className="h-[1px] bg-white/5" />
                        <div className="flex justify-between items-end">
                          <span className="text-xs font-bold tracking-widest uppercase text-white/40">Total Amount</span>
                          <span className="text-3xl font-serif text-white">$92.54</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setStep(2)}
                        className="w-full bg-white text-black py-5 rounded-[2rem] font-bold tracking-widest uppercase text-xs hover:bg-brand-gold hover:text-white transition-all flex items-center justify-center space-x-2"
                      >
                        <span>Select Payment Method</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h4 className="text-sm font-bold tracking-widest uppercase text-white mb-8">Secure Payment Gateway</h4>
                      
                      <div className="grid grid-cols-1 gap-4 mb-4">
                        {[
                          { id: 'apple', label: 'Apple Pay', icon: Apple, color: 'hover:bg-white/10' },
                          { id: 'google', label: 'Google Pay', icon: Wallet, color: 'hover:bg-blue-500/10' },
                        ].map((method) => (
                          <button
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id)}
                            className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                              paymentMethod === method.id 
                                ? 'bg-brand-gold/10 border-brand-gold' 
                                : 'bg-white/5 border-white/5 ' + method.color
                            }`}
                          >
                            <div className="flex items-center space-x-4">
                              <method.icon className={`w-5 h-5 ${paymentMethod === method.id ? 'text-brand-gold' : 'text-white/40'}`} />
                              <span className="text-xs font-bold tracking-widest uppercase text-white">{method.label}</span>
                            </div>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              paymentMethod === method.id ? 'border-brand-gold bg-brand-gold' : 'border-white/10'
                            }`}>
                              {paymentMethod === method.id && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">Direct Bank / Card Entry</span>
                            <CreditCard className="w-4 h-4 text-white/20" />
                        </div>
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Card Number" 
                                className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold/30"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <input 
                                type="text" 
                                placeholder="MM/YY" 
                                className="bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold/30"
                            />
                            <input 
                                type="password" 
                                placeholder="CVC" 
                                className="bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold/30"
                            />
                        </div>
                        <p className="text-[9px] text-white/20 tracking-wider">Payments are encrypted and secured by PCI-DSS protocols for The Grand Atrium LLC.</p>
                      </div>

                      <div className="pt-6 flex gap-4">
                        <button 
                          onClick={() => setStep(1)}
                          className="flex-1 py-4 md:py-5 rounded-[2rem] border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/40"
                        >
                          Back
                        </button>
                        <button 
                          onClick={() => setStep(3)}
                          className="flex-[2] bg-brand-gold text-white py-4 md:py-5 rounded-[2rem] font-bold tracking-widest uppercase text-xs shadow-xl shadow-brand-gold/20"
                        >
                          Authorize Payment $92.54
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <div className="w-24 h-24 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-brand-gold/30">
                        <CheckCircle2 className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="font-serif text-4xl text-white mb-4">ORDER CONFIRMED</h3>
                      <p className="text-white/40 font-light mb-10 max-w-sm mx-auto tracking-wide">
                        Your order #GA-8821 is being prepared. <br />
                        Live tracking has been sent to your device.
                      </p>
                      
                      <div className="bg-white/5 p-8 rounded-3xl mb-12 text-left border border-white/5">
                        <div className="flex items-center space-x-3 mb-4">
                          <MapPin className="w-4 h-4 text-brand-gold" />
                          <span className="text-[10px] font-bold tracking-widest uppercase text-white/60">Target Destination</span>
                        </div>
                        <p className="text-white text-sm font-medium">Penthouse Suite 14A, 750 7th Avenue, NY</p>
                      </div>

                      <button 
                        onClick={() => setStep(1)}
                        className="text-brand-gold text-xs font-bold tracking-[0.3em] uppercase hover:underline"
                      >
                        Return to Menu
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
