'use client';

import { motion } from 'motion/react';
import { Mail, Instagram, Twitter, Phone, MapPin, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-black pt-32 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="flex flex-col mb-10">
              <span className="font-serif text-3xl tracking-widest text-brand-gold uppercase">The Grand</span>
              <span className="font-sans text-sm tracking-[0.6em] text-white/60 uppercase">Atrium</span>
            </Link>
            <p className="text-white/40 max-w-md font-light leading-loose mb-10">
              Redefining the culinary landscape of 2026. A fusion of clinical excellence, AI-enhanced service, and classic hospitality. Situated in the heart of the city, serving memories on a dark marble canvas.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Mail].map((Icon, i) => (
                <button key={i} className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 hover:border-brand-gold transition-colors">
                  <Icon className="w-5 h-5 text-white/60" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-brand-gold mb-12">Contact & Location</h4>
            <div className="space-y-8">
              <div className="flex items-start space-x-4 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:text-brand-gold transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-white/80 font-medium mb-1">1200 Avenue of the Americas</p>
                  <p className="text-xs text-white/40">New York, NY 10036</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:text-brand-gold transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-white/80 font-medium mb-1">+1 (212) 555-0199</p>
                  <p className="text-xs text-white/40">Host assistance 10AM - 11PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-brand-gold mb-12">Restaurant Hours</h4>
            <div className="space-y-4">
              {[
                { day: "Mon - Thu", time: "11:00 AM - 10:30 PM" },
                { day: "Fri - Sat", time: "11:00 AM - 12:00 AM" },
                { day: "Sunday", time: "10:00 AM - 10:00 PM" }
              ].map((h, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-white/40 uppercase tracking-widest text-[10px] font-bold">{h.day}</span>
                  <span className="text-white font-medium">{h.time}</span>
                </div>
              ))}
              <div className="pt-6">
                <Link 
                  href="https://maps.app.goo.gl/dfDu5k24ZY8xirkY8" 
                  target="_blank"
                  className="flex items-center space-x-2 text-brand-gold text-xs font-bold tracking-widest uppercase hover:underline"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] uppercase font-bold tracking-widest text-white/20">
            © 2026 THE GRAND ATRIUM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8">
            {['Privacy Policy', 'Terms of Service', 'ADA Accessibility'].map(t => (
              <Link key={t} href="#" className="text-[10px] uppercase font-bold tracking-widest text-white/20 hover:text-white transition-colors">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
