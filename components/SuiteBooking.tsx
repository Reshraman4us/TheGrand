'use client';

import { motion } from 'motion/react';
import { Bed, Sparkles, Map, Crown } from 'lucide-react';

export default function SuiteBooking() {
  const suites = [
    {
      name: "The Platinum Suite",
      description: "Overlooking the city skyline, featuring a private dry-bar and 24/7 personalized concierge service.",
      price: "$1,200",
      features: ["Skyline View", "Private Bar", "Smart Home Integration"],
      image: "https://picsum.photos/seed/suite1/800/600"
    },
    {
      name: "Heritage Private Room",
      description: "A dark mahogany haven for executive meetings and intimate group celebrations. Sound-proofed for privacy.",
      price: "$850",
      features: ["Acoustic Isolation", "Private Waiter", "Wine Cellar Access"],
      image: "https://picsum.photos/seed/suite2/800/600"
    }
  ];

  return (
    <section id="suites" className="py-32 bg-brand-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <span className="text-brand-gold font-mono text-sm tracking-[0.4em] uppercase mb-4 block">Exclusive Accommodations</span>
          <h2 className="font-serif text-5xl md:text-7xl text-white leading-tight">
            PRIVATE <span className="italic text-brand-gold">SUITES</span> & ROOMS
          </h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {suites.map((suite, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative overflow-hidden rounded-[3rem] glass border-white/5"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8 }}
                  src={suite.image} 
                  alt={suite.name} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-serif text-white mb-3">{suite.name}</h3>
                    <p className="text-white/40 text-sm font-light max-w-sm">{suite.description}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold tracking-widest text-brand-gold uppercase block mb-1">From</span>
                    <span className="text-2xl font-serif text-white">{suite.price}</span>
                    <span className="text-[10px] text-white/20 block">/ per booking</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-10">
                  {suite.features.map(f => (
                    <span key={f} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/60">
                      {f}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ backgroundColor: "white", color: "black" }}
                  className="w-full py-5 rounded-2xl border border-white/20 text-xs font-bold tracking-widest uppercase text-white transition-all flex items-center justify-center space-x-3"
                >
                  <Bed className="w-4 h-4" />
                  <span>Check Availability</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
