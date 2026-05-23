'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-brand-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block underline underline-offset-8">Visit Us</span>
            <h2 className="font-serif text-5xl md:text-7xl text-white leading-tight mb-10">
              LOCATE THE <br /><span className="italic text-brand-gold">ATRIUM</span>
            </h2>
            
            <div className="space-y-12 mb-12">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-gold transition-colors">
                  <MapPin className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-2">Primary Location</h4>
                  <p className="text-white/40 text-lg font-light leading-relaxed">
                    1200 Avenue of the Americas<br />
                    Manhattan, New York, NY 10036
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:border-brand-gold transition-colors">
                  <Phone className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-2">Reservations & Concierge</h4>
                  <p className="text-white/40 text-lg font-light leading-relaxed">
                    +1 (212) 555-0199<br />
                    hello@grandatrium.com
                  </p>
                </div>
              </div>
            </div>

            <motion.a
                href="https://maps.app.goo.gl/dfDu5k24ZY8xirkY8"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-3 bg-white text-black px-10 py-5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-brand-gold hover:text-white transition-all"
            >
                <span>Get Directions</span>
                <MapPin className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-[3rem] overflow-hidden glass border-white/5 grayscale hover:grayscale-0 transition-all duration-1000"
          >
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1715961600000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-60 contrast-125"
            />
            {/* Overlay Grid */}
            <div className="absolute inset-0 pointer-events-none border-[20px] border-[#050505]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
