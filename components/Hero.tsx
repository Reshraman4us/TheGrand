'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img 
          src="/src/assets/images/hero_restaurant_interior_1779119652669.png"
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Steam overlay effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="inline-block py-2 px-4 border border-brand-gold/30 rounded-full text-xs font-bold tracking-[0.3em] uppercase text-brand-gold mb-8">
            Experience 2026 Fine Dining
          </span>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter text-white mb-8">
            CULINARY <br />
            <span className="italic font-light text-brand-gold">EXCELLENCE</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 font-light tracking-wide leading-relaxed">
            Where tradition meets clinical precision. Discover the art of modern USA gastronomy driven by AI-curated flavors and bespoke hospitality.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full md:w-auto bg-white text-black px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-brand-gold hover:text-white transition-all flex items-center justify-center space-x-3"
          >
            <span>Reserve a Table</span>
            <ArrowDownRight className="w-4 h-4" />
          </motion.button>
          
          <motion.button 
            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            className="w-full md:w-auto border border-white/20 text-white px-10 py-5 rounded-full text-sm font-bold tracking-widest uppercase backdrop-blur-sm"
          >
            Explore Menu
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4">Scroll to discover</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
