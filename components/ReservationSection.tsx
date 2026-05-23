'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Clock, ShieldCheck, Gem } from 'lucide-react';

export default function ReservationSection() {
  const [bookingType, setBookingType] = useState('Standard');

  return (
    <section id="reservations" className="py-32 relative overflow-hidden bg-[#050505]">
      {/* Decorative side text */}
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 rotate-90 hidden lg:block">
        <span className="text-[120px] font-serif text-white/5 opacity-5 tracking-tighter uppercase whitespace-nowrap">
          The Grand Experience
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block underline underline-offset-8">Table Booking 2.0</span>
            <h2 className="font-serif text-5xl md:text-7xl text-white leading-[1.1] mb-8">
              SECURE YOUR <br /><span className="italic text-brand-gold">PRIVATE MOMENT</span>
            </h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mb-10 max-w-lg">
              Our smart reservation system ensures real-time availability. Choose between our signature Atrium seating or the exclusive VIP Cellar experiences.
            </p>

            <div className="space-y-6">
              {[
                { icon: ShieldCheck, title: "Instant Confirmation", desc: "No more waiting for call-backs. AI-driven logistics." },
                { icon: Gem, title: "VIP Experiences", desc: "Access to private tasting menus and chef-led sessions." }
              ].map((feature, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="p-3 glass rounded-xl text-brand-gold">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-1">{feature.title}</h4>
                    <p className="text-white/40 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass p-10 rounded-[2.5rem] border-white/5"
          >
            <div className="flex bg-black/40 p-1.5 rounded-2xl mb-10">
              {['Standard', 'VIP', 'Event'].map((type) => (
                <button
                  key={type}
                  onClick={() => setBookingType(type)}
                  className={`flex-1 py-3 text-[10px] font-bold tracking-widest uppercase rounded-xl transition-all ${
                    bookingType === type ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20' : 'text-white/40 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase ml-2">Date</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-gold/50 transition-colors"
                    />
                    <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase ml-2">Time</label>
                  <div className="relative">
                    <input 
                      type="time" 
                      className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white focus:outline-none focus:border-brand-gold/50 transition-colors"
                    />
                    <Clock className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase ml-2">Party Size</label>
                <div className="relative">
                  <select className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white appearance-none focus:outline-none focus:border-brand-gold/50 transition-colors">
                    {[1,2,4,6,8,12].map(n => <option key={n} value={n}>{n} Persons</option>)}
                    <option value="12+">12+ Persons (Large Event)</option>
                  </select>
                  <Users className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase ml-2">Special Requests</label>
                <textarea 
                  placeholder="Anniversary, dietary restrictions, preferred table..."
                  className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white h-24 focus:outline-none focus:border-brand-gold/50 transition-colors"
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button" 
                className="w-full bg-brand-gold text-white font-bold py-5 rounded-2xl uppercase tracking-widest text-xs shadow-xl shadow-brand-gold/20"
              >
                Request Reservation
              </motion.button>

              <p className="text-[10px] text-center text-white/30 leading-relaxed">
                By clicking request, you agree to our 2026 Reserving Policy. <br />
                $25 no-show fee applies per guest for VIP bookings.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
