'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Order Now', href: '#order' },
    { name: 'Our Story', href: '#story' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass py-4 shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="group">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="font-serif text-2xl tracking-widest text-brand-gold uppercase leading-none">The Grand</span>
            <span className="font-sans text-xs tracking-[0.5em] text-white/60 uppercase ml-1">Atrium</span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link 
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase text-white/80 hover:text-brand-gold transition-colors"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2"
          >
            <ShoppingCart className="w-5 h-5 text-white/90" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-brand-gold rounded-full" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            className="hidden md:flex items-center space-x-2 bg-white text-black px-5 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-brand-gold hover:text-white transition-all duration-300"
          >
            <User className="w-4 h-4" />
            <span>Login</span>
          </motion.button>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-serif tracking-widest uppercase text-white/90"
                >
                  {link.name}
                </Link>
              ))}
              <button className="bg-brand-gold text-white py-4 rounded-xl text-sm font-bold uppercase tracking-widest">
                Login / Register
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
