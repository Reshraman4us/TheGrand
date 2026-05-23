'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import menuData from '@/lib/menu-data.json';
import { Star, Flame, Leaf, Clock } from 'lucide-react';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? menuData.items 
    : menuData.items.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-32 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-brand-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Our Culinary Map</span>
            <h2 className="font-serif text-5xl md:text-7xl text-white leading-tight">
              THE <br />DIGITAL <span className="italic text-brand-gold">MENU</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {menuData.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${
                  activeCategory === cat 
                    ? 'bg-brand-gold text-white' 
                    : 'border border-white/10 text-white/60 hover:border-brand-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#111]">
                  <motion.img 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.8 }}
                    src={item.image || `https://picsum.photos/seed/${item.id}/600/800`}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
                  
                  {/* Overlay Info */}
                  <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center space-x-2 text-brand-gold mb-3">
                      {item.tags?.includes('Signature') && <Star className="w-4 h-4 fill-brand-gold" />}
                      {item.calories && (
                        <div className="flex items-center space-x-1 text-[10px] uppercase tracking-widest text-white/60 bg-white/10 px-2 py-0.5 rounded-full">
                          <Flame className="w-3 h-3" />
                          <span>{item.calories} kcal</span>
                        </div>
                      )}
                    </div>
                    <h3 className="font-serif text-3xl text-white mb-2">{item.name}</h3>
                    <p className="text-white/60 text-sm font-light line-clamp-2 mb-6 group-hover:line-clamp-none transition-all duration-500">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-serif text-brand-gold">${item.price}</span>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-black px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest"
                      >
                        Add to Order
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
